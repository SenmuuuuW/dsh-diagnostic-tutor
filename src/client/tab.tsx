/**
 * The docked Current lesson tab.
 *
 * One lesson, beside the chat: the teaching material the tutor wrote for the
 * active attempt, the session's progress, and the green "answer in the chat"
 * card. The planning map lives in the Learning map page; this surface stays
 * narrow and only renders the lesson itself.
 */

import { pickActiveLessonUnit } from './lesson-units.js'
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

import type { CourseAttempt, Curriculum, CurriculumItem } from '../path.js'
import { LessonBody } from './blocks.jsx'
import type { BlockInteraction } from './blocks.jsx'
import { isKnownBlock } from '../block-types.js'
import { Icon } from './design-icons.jsx'
import { useDesignText } from './design-text.js'
import { LanguageToggle } from './language-toggle.js'
import { StudySession } from './study.jsx'
import { StudySessionV2 } from './study-v2.jsx'
import { consumeStudyIntent, STUDY_INTENT_EVENT } from './study-intent.js'
import { useLang } from './i18n.js'
import { useCoursePath } from './course-learning.js'
import type { PanelClient } from './use-learning.js'
import { defaultClient, useLearning } from './use-learning.js'
import { useCurrentSessionId } from './use-session.js'
import { announcePathState, PATH_PAUSED_EVENT, PATH_RESUMED_EVENT } from './path-events.js'
import type { OverviewResponse } from '../contract.js'
import type { StudyProgress, StudyProgressInput } from '../path.js'

/** The tab chip's text. */
export function LearningTabTitle(): ReactNode {
  return useDesignText().tabTitle
}

export interface LearningTabProps {
  client?: PanelClient
  sessionId?: string | undefined
  uiSession?: unknown
  initialOverview?: OverviewResponse | undefined
  onOpenMapPage?: (() => void) | undefined
  onOpenSession?: ((sessionId: string) => boolean) | undefined
  /** Return to the conversation, where the tutor actually teaches. */
  onOpenChat?: (() => void) | undefined
  /** Keep the right panel half-screen or make Study cover the frame. */
  onStudyLayout?: ((mode: 'half' | 'full') => void) | undefined
}

function duration(value: number, lang: 'en' | 'zh'): string {
  if (value < 120) return lang === 'zh' ? `${value} 分钟` : `${value} min`
  return lang === 'zh' ? `${Number((value / 60).toFixed(1))} 小时` : `${Number((value / 60).toFixed(1))} h`
}
function codeFor(plan: Curriculum, item: CurriculumItem): string {
  const moduleIndex = plan.modules.findIndex((module) => module.id === item.moduleId)
  const within = plan.items.filter((entry) => entry.moduleId === item.moduleId).findIndex((entry) => entry.id === item.id)
  return `${moduleIndex + 1}.${within + 1}`
}
function attemptFor(attempts: readonly CourseAttempt[], activeId: string | null): CourseAttempt | undefined {
  return attempts.find((attempt) => attempt.id === activeId)
}

function EmptyTab({ title, body, action }: { title: string; body: string; action?: { label: string; run: () => void } | undefined }): ReactNode {
  return (
    <div className="dtx-tab">
      <div className="dtx-tab-inner dtx-tab-empty">
        <span className="dtx-tab-empty-icon"><Icon name="book" size={32} /></span>
        <h2>{title}</h2>
        <p>{body}</p>
        {action !== undefined && <button type="button" className="dtx-primary" onClick={action.run}>{action.label}</button>}
        <div style={{ marginTop: 18 }}><LanguageToggle /></div>
      </div>
    </div>
  )
}

/**
 * The docked learning surface.
 */
export function LearningTab({
  client,
  sessionId,
  uiSession,
  initialOverview,
  onOpenMapPage,
  onOpenSession,
  onOpenChat,
  onStudyLayout,
}: LearningTabProps): ReactNode {
  const text = useDesignText()
  const lang = useLang()
  const liveSession = useCurrentSessionId(uiSession)
  const activeSession = uiSession === undefined ? sessionId : liveSession
  const learning = useLearning({ client: client ?? defaultClient, sessionId: activeSession, initialOverview, onOpenSession })
  const courseId = learning.overview?.course?.id
  const view = useCoursePath((client ?? defaultClient).pathClient, courseId, activeSession)
  const attempt = useMemo(() => {
    const active = view?.run?.attempts.find((entry) => entry.id === view.run?.activeAttemptId)
    return active ?? attemptFor(view?.run?.attempts ?? [], view?.run?.activeAttemptId ?? null)
  }, [view])
  const route = useMemo(() => {
    if (view === null) return null
    const version = attempt?.version ?? view.path.acceptedVersion
    return view.path.curricula.find((entry) => entry.version === version) ?? null
  }, [view, attempt])
  const item = route?.items.find((entry) => entry.id === attempt?.itemId) ?? null
  const module = route?.modules.find((entry) => entry.id === item?.moduleId) ?? null
  const units = useMemo(() => {
    const latest = new Map<string, NonNullable<typeof attempt>['units'][number]>()
    for (const unit of attempt?.units ?? []) latest.set(unit.lesson.nodeId, unit)
    return [...latest.values()]
  }, [attempt])
  const activeUnit = pickActiveLessonUnit(units, attempt?.study)
  const hasStudy = activeUnit !== undefined && activeUnit.lesson.blocks.length > 0
  const done = view === null ? 0 : new Set((view.run?.attempts ?? []).filter((entry) => entry.status === 'completed' && entry.version === (attempt?.version ?? view.path.acceptedVersion)).map((entry) => entry.itemId)).size
  const pathClient = (client ?? defaultClient).pathClient
  const [busy, setBusy] = useState(false)
  const [studyMode, setStudyMode] = useState(false)
  const [studyFullscreen, setStudyFullscreen] = useState(false)
  const [studyStart, setStudyStart] = useState<StudyProgress | undefined>(undefined)
  const pendingStudyEntry = useRef<{ fullscreen: boolean } | null>(null)
  const latestStudy = useRef<StudyProgress | undefined>(attempt?.study)
  const pendingStudy = useRef<StudyProgressInput | null>(null)
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const savingStudy = useRef(false)
  const studyLayoutRef = useRef(onStudyLayout)
  studyLayoutRef.current = onStudyLayout
  const hadStudy = useRef(false)
  const [notice, setNotice] = useState('')
  const [pausedLocal, setPausedLocal] = useState(false)
  const operationId = () => typeof globalThis.crypto?.randomUUID === 'function' ? globalThis.crypto.randomUUID() : `tab-${Date.now().toString(36)}`
  useEffect(() => {
    const incoming = attempt?.study
    if (incoming === undefined) return
    const current = latestStudy.current
    if (current === undefined || Date.parse(incoming.updatedAt) >= Date.parse(current.updatedAt)) latestStudy.current = incoming
  }, [attempt?.study])

  const flushStudy = useCallback(async (): Promise<void> => {
    if (pendingStudy.current === null || savingStudy.current) return
    if (pathClient?.saveStudy === undefined || view === null || courseId === undefined || activeSession === undefined || attempt === undefined) return
    const progress = pendingStudy.current
    pendingStudy.current = null
    savingStudy.current = true
    try {
      await pathClient.saveStudy({ sessionId: activeSession, courseId, attemptId: attempt.id, progress, savedAt: new Date().toISOString() })
    } catch {
      // Study position is presentation state; a failed save must not interrupt reading.
    } finally {
      savingStudy.current = false
      if (pendingStudy.current !== null) void flushStudy()
    }
  }, [pathClient, view, courseId, activeSession, attempt])

  const queueStudy = useCallback((progress: StudyProgressInput): void => {
    pendingStudy.current = progress
    latestStudy.current = { ...progress, updatedAt: new Date().toISOString() }
    if (saveTimer.current !== null) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => { void flushStudy() }, 350)
  }, [flushStudy])

  const beginStudy = useCallback((fullscreenOverride?: boolean): void => {
    pendingStudyEntry.current = null
    const initial = latestStudy.current ?? attempt?.study
    setStudyStart(initial)
    setStudyMode(true)
    setStudyFullscreen(fullscreenOverride ?? initial?.fullscreen ?? false)
  }, [attempt?.study])

  useEffect(() => () => {
    if (saveTimer.current !== null) clearTimeout(saveTimer.current)
  }, [])

  useEffect(() => {
    const flush = (): void => {
      if (saveTimer.current !== null) { clearTimeout(saveTimer.current); saveTimer.current = null }
      void flushStudy()
    }
    const visibility = (): void => { if (document.visibilityState === 'hidden') flush() }
    window.addEventListener('pagehide', flush)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      window.removeEventListener('pagehide', flush)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [flushStudy])
  const nudge = async (kind: 'continue' | 'checkin' | 'teachback') => {
    if (pathClient === undefined || view === null || attempt === undefined || courseId === undefined || activeSession === undefined) return
    setBusy(true); setNotice('')
    try {
      const result = await pathClient.start({
        sessionId: activeSession, courseId, expectedRevision: view.path.revision,
        version: attempt.version, itemId: attempt.itemId, operationId: operationId(),
        resume: true, ...(kind === 'checkin' ? { checkin: true } : {}), ...(kind === 'teachback' ? { teachBack: true } : {}),
      })
      if (!result.prompted) setNotice(result.promptReason ?? text.tabTutorUnreachable)
      else { announcePathState(false); setPausedLocal(false); onOpenChat?.() }
    } catch (error) {
      setNotice(error instanceof Error ? error.message : text.tabTutorUnreachable)
    } finally { setBusy(false) }
  }
  const pause = async () => {
    if (pathClient?.pause === undefined || view === null || courseId === undefined || activeSession === undefined) return
    setBusy(true); setNotice('')
    try {
      await pathClient.pause({ sessionId: activeSession, courseId, expectedRevision: view.path.revision })
      announcePathState(true)
      setPausedLocal(true)
      setNotice(text.lessonPausedNotice)
    } catch (error) {
      setNotice(error instanceof Error ? error.message : text.tabPauseFailed)
    } finally { setBusy(false) }
  }

  useEffect(() => {
    if (attempt?.status === 'interrupted') setPausedLocal(true)
    else if (attempt?.status === 'working' || attempt?.status === 'requested') setPausedLocal(false)
  }, [attempt?.status])
  useEffect(() => {
    const paused = () => setPausedLocal(true)
    const resumed = () => setPausedLocal(false)
    window.addEventListener(PATH_PAUSED_EVENT, paused)
    window.addEventListener(PATH_RESUMED_EVENT, resumed)
    return () => {
      window.removeEventListener(PATH_PAUSED_EVENT, paused)
      window.removeEventListener(PATH_RESUMED_EVENT, resumed)
    }
  }, [])

  useEffect(() => {
    // A request can arrive just before this tab mounts (Home opens the tab and
    // asks for Study in the same click) or while it is already mounted.
    const enter = (intent: ReturnType<typeof consumeStudyIntent>) => {
      if (intent === null) return
      // The tab can mount before the path view has loaded. Defer the entry
      // until an attempt exists, otherwise the first Study render starts at 0.
      if (attempt === undefined) { pendingStudyEntry.current = { fullscreen: intent.fullscreen }; return }
      const initial = latestStudy.current ?? attempt.study
      setStudyStart(initial)
      setStudyMode(true)
      setStudyFullscreen(intent.fullscreen)
    }
    enter(consumeStudyIntent())
    const openStudy = () => enter(consumeStudyIntent())
    window.addEventListener(STUDY_INTENT_EVENT, openStudy)
    return () => window.removeEventListener(STUDY_INTENT_EVENT, openStudy)
  }, [])

  useEffect(() => {
    const intent = pendingStudyEntry.current
    if (intent === null || attempt === undefined) return
    pendingStudyEntry.current = null
    setStudyStart(latestStudy.current ?? attempt.study)
    setStudyMode(true)
    setStudyFullscreen(intent.fullscreen)
  }, [attempt])

  useEffect(() => {
    if (studyMode) studyLayoutRef.current?.(studyFullscreen ? 'full' : 'half')
    else if (hadStudy.current) studyLayoutRef.current?.('half')
    hadStudy.current = studyMode
  }, [studyMode, studyFullscreen])

  useEffect(() => () => {
    if (hadStudy.current) studyLayoutRef.current?.('half')
  }, [])

  const blockInteraction: BlockInteraction | undefined = attempt === undefined || view === null || pathClient?.answer === undefined || courseId === undefined || activeSession === undefined
    ? undefined
    : {
        attemptId: attempt.id,
        responses: attempt.responses ?? [],
        ...(pathClient.source === undefined ? {} : {
          loadSource: async (sourceId: string) => (await pathClient.source!(sourceId)).source,
        }),
        submit: async (blockId, answers) => {
          try {
            await pathClient.answer!({
              sessionId: activeSession, courseId, expectedRevision: view.path.revision,
              attemptId: attempt.id, blockId, answers,
            })
          } catch (error) {
            setNotice(error instanceof Error ? error.message : text.answerFailed)
            throw error
          }
        },
      }

  if (courseId === undefined) {
    return <EmptyTab title={text.tabEmptyTitle} body={text.tabEmptyBody} action={onOpenMapPage === undefined ? undefined : { label: text.openLearningMap, run: onOpenMapPage }} />
  }
  if (view === null) {
    return <EmptyTab title={text.lessonWaiting} body={text.lessonWaitingBody} action={onOpenMapPage === undefined ? undefined : { label: text.openLearningMap, run: onOpenMapPage }} />
  }
  if (attempt === undefined || route === null || item === null) {
    return <EmptyTab title={text.emptyLessonTitle} body={text.emptyLessonBody} action={onOpenMapPage === undefined ? undefined : { label: text.openLearningMap, run: onOpenMapPage }} />
  }
  if (studyMode && activeUnit !== undefined) {
    return <StudySessionV2
      title={item.title}
      courseTitle={learning.overview?.course?.title}
      moduleTitle={module?.title}
      code={codeFor(route, item)}
      blocks={activeUnit.lesson.blocks}
      interaction={blockInteraction}
      onExit={() => { void flushStudy(); setStudyMode(false); setStudyFullscreen(false) }}
      onOpenChat={onOpenChat}
      fullscreen={studyFullscreen}
      onToggleFullscreen={() => setStudyFullscreen((value) => !value)}
      initialStudy={studyStart}
      onProgress={queueStudy}
    />
  }

  const paused = pausedLocal || attempt.status === 'interrupted'
  const status = attempt.status === 'completed' ? text.lessonComplete : paused ? text.lessonInterrupted : text.lessonStatusCurrent
  const tone = attempt.status === 'completed' ? 'green' : paused ? 'amber' : 'blue'
  return (
    <div className="dtx-tab">
      <div className="dtx-tab-inner">
      <h2>{item.title}</h2>
      <p className="dtx-tab-head-meta">{learning.overview?.course?.title ?? ''}{module !== null ? ` · ${module.title}` : ''} · {codeFor(route, item)}</p>
      <div className="dtx-tab-pills">
        <span className="dtx-pill" data-tone={tone}>{status}</span>
        <span className="dtx-pill" data-tone="gray">{text.routeLabel(route.version)}</span>
        <span className="dtx-pill" data-tone="gray">{text.unitsWritten(attempt.units.length)}</span>
      </div>
      <p className="dtx-tab-teachhint">{text.teacherLeads} {text.teacherLeadsHint}</p>
      <div className="dtx-tab-progress"><span>{text.sessionProgress(done, route.items.length)}</span><span>{text.routeLabel(route.version)}</span></div>
      {activeUnit !== undefined && activeUnit.lesson.blocks.length > 0 && <div className="dtx-study-entry"><div><p className="dtx-study-entry-title">{text.studyFocus}</p><p className="dtx-study-entry-body">{text.studyEntryBody}</p></div><button type="button" className="dtx-primary" onClick={() => beginStudy()}>{text.studyStart}<Icon name="arrow-right" size={15} /></button></div>}
      <div className="dtx-tab-actions">
        {paused
          ? <>
              <button type="button" className="dtx-primary" disabled={busy} onClick={() => void nudge('continue')}>{text.resumeLesson}</button>
              {onOpenChat !== undefined && <button type="button" className="dtx-link" onClick={onOpenChat}>{text.backToChat}</button>}
            </>
          : <>
              <button type="button" className={hasStudy ? 'dtx-secondary' : 'dtx-primary'} disabled={busy || attempt.status === 'completed'} onClick={() => void nudge('continue')}>{text.resumeTeaching}</button>
              <button type="button" className="dtx-secondary" disabled={busy || attempt.status === 'completed' || attempt.units.length === 0} onClick={() => void nudge('teachback')}>{text.explainBack}</button>
              <button type="button" className="dtx-secondary" disabled={busy || attempt.status === 'completed'} onClick={() => void nudge('checkin')}>{text.checkIn}</button>
              {attempt.status !== 'completed' && pathClient?.pause !== undefined && <button type="button" className="dtx-link" disabled={busy} onClick={() => void pause()}>{text.pauseLesson}</button>}
              {onOpenChat !== undefined && <button type="button" className="dtx-link" onClick={onOpenChat}>{text.backToChat}</button>}
            </>}
      </div>
      {notice !== '' ? <p className="dtx-tab-notice">{notice}</p>
        : paused ? <p className="dtx-tab-notice">{text.lessonPausedResumeHint}</p> : null}
      <div className="dtx-tab-divider" />
      {units.length === 0
        ? <div className="dtx-tab-empty" style={{ minHeight: 260 }}>
            <span className="dtx-tab-empty-icon"><Icon name="spark" size={28} /></span>
            <h2>{text.lessonWaiting}</h2>
            <p>{text.lessonWaitingBody}</p>
            {onOpenMapPage !== undefined && <button type="button" className="dtx-secondary" onClick={onOpenMapPage}>{text.openLearningMap}</button>}
          </div>
        : <>
            <h3 className="dtx-tab-section"><span className="dtx-section-icon"><Icon name="book" size={16} /></span>{text.lessonContents}</h3>
            {units.map((unit) => <article key={unit.lesson.nodeId}>
              {units.length > 1 && <h3 className="dtx-tab-section">{unit.lesson.title}</h3>}
              {unit.lesson.blocks.map((block) => isKnownBlock(block) && block.type === 'diagram'
                ? <details className="dtx-tab-fold" key={block.id}>
                    <summary>{text.lessonDiagram}{block.content.caption !== undefined ? ` · ${block.content.caption}` : ''}</summary>
                    <LessonBody blocks={[block]} interaction={blockInteraction} />
                  </details>
                : <LessonBody key={block.id} blocks={[block]} interaction={blockInteraction} />)}
            </article>)}
          </>}
      {attempt.outcome !== null && <div className="dtx-tab-outcome"><b>{text.outcomeLabel}</b>{attempt.outcome}</div>}
      {onOpenMapPage !== undefined && <div className="dtx-tab-linkrow" style={{ marginTop: 18 }}>
        <button type="button" className="dtx-secondary" onClick={onOpenMapPage}><Icon name="map" size={15} />{text.openLearningMap}</button>
        <LanguageToggle />
      </div>}
      </div>
    </div>
  )
}
