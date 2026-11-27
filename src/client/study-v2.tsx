/**
 * v1.2 Interactive Study — Direction C focused learning canvas.
 *
 * Layout: compact header, thin progress track, step rail (desktop sidebar,
 * mobile bottom sheet), one block at a time, and a prev / position / next
 * footer.
 *
 * Runtime contracts are the same as the original StudySession:
 * - answers go through `interaction.submit`; `onRecorded` only observes;
 * - a quiz or flashcard with an interaction blocks Continue/Finish and the
 *   rail until its answer is recorded (the rail can revisit, never skip);
 * - scene position is presentation state, persisted through `onProgress`;
 * - nothing advances on its own and the finish screen states facts only.
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

import type { StoredBlock } from '../contract.js'
import type { SceneProgress, StudyProgress, StudyProgressInput } from '../path.js'
import { isKnownBlock } from '../block-types.js'
import { LessonBody } from './blocks.jsx'
import type { BlockInteraction } from './blocks.jsx'
import { useDesignText } from './design-text.js'
import { Icon } from './design-icons.jsx'
import { useLang } from './i18n.js'
import { StudyRail, type StudyRailStep } from './study-rail.jsx'
import { StudyNavFooter } from './study-nav-footer.jsx'

export interface StudySessionV2Props {
  title: string
  courseTitle?: string | undefined
  moduleTitle?: string | undefined
  code?: string | undefined
  blocks: readonly StoredBlock[]
  interaction?: BlockInteraction | undefined
  onExit: () => void
  onOpenChat?: (() => void) | undefined
  fullscreen?: boolean | undefined
  onToggleFullscreen?: (() => void) | undefined
  initialStudy?: StudyProgress | undefined
  onProgress?: ((progress: StudyProgressInput) => void) | undefined
}

const TYPE_LABELS = {
  text: { zh: '阅读', en: 'Read' },
  example: { zh: '例子', en: 'Example' },
  diagram: { zh: '图解', en: 'Diagram' },
  check: { zh: '检查', en: 'Check' },
  formula: { zh: '公式', en: 'Formula' },
  code: { zh: '代码', en: 'Code' },
  quiz: { zh: '练习', en: 'Practice' },
  flashcard: { zh: '闪卡', en: 'Flashcard' },
  resource: { zh: '资料', en: 'Resource' },
  comparison: { zh: '对比', en: 'Comparison' },
  slider: { zh: '拖动探索', en: 'Explore' },
  'step-through': { zh: '分步演示', en: 'Step through' },
  figure: { zh: '图示', en: 'Figure' },
  image: { zh: '图片', en: 'Image' },
  scene: { zh: '动态场景', en: 'Interactive scene' },
} as const

function isPractice(block: StoredBlock): boolean {
  return isKnownBlock(block) && (block.type === 'quiz' || block.type === 'flashcard')
}

function typeLabel(block: StoredBlock, lang: 'en' | 'zh'): string {
  if (!isKnownBlock(block)) return lang === 'zh' ? '未知内容' : 'Unknown'
  return TYPE_LABELS[block.type]?.[lang] ?? block.type
}

export function StudySessionV2({
  title, courseTitle, moduleTitle, code, blocks, interaction, onExit, onOpenChat,
  fullscreen = false, onToggleFullscreen, initialStudy, onProgress,
}: StudySessionV2Props): ReactNode {
  const text = useDesignText()
  const lang = useLang()

  const initialIndex = (() => {
    if (initialStudy === undefined) return 0
    const found = blocks.findIndex((block) => block.id === initialStudy.blockId)
    if (found >= 0) return found
    return Math.min(Math.max(initialStudy.stepIndex, 0), Math.max(blocks.length - 1, 0))
  })()

  const [step, setStep] = useState(initialIndex)
  const [finished, setFinished] = useState(initialStudy?.finished === true)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [recorded, setRecorded] = useState<Set<string>>(
    () => new Set((interaction?.responses ?? []).map((response) => response.blockId)),
  )
  const sceneStates = useRef<Record<string, SceneProgress>>({ ...(initialStudy?.scenes ?? {}) })
  const current = blocks[step]
  const rootRef = useRef<HTMLDivElement>(null)
  const onProgressRef = useRef(onProgress)
  onProgressRef.current = onProgress

  const live = useRef({ step, finished, fullscreen })
  live.current = { step, finished, fullscreen }
  const restored = useRef(false)
  const scrollReady = useRef(false)
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const scrollRatio = (): number => {
    if (!scrollReady.current && initialStudy !== undefined) return initialStudy.scrollRatio
    const element = rootRef.current
    if (element === null) return 0
    const max = element.scrollHeight - element.clientHeight
    return max <= 0 ? 0 : Math.min(1, Math.max(0, element.scrollTop / max))
  }

  const report = (): void => {
    const state = live.current
    const block = blocks[state.step]
    if (block === undefined || onProgressRef.current === undefined) return
    const data: StudyProgressInput = {
      blockId: block.id,
      stepIndex: state.step,
      scrollRatio: scrollRatio(),
      fullscreen: state.fullscreen,
      finished: state.finished,
    }
    if (Object.keys(sceneStates.current).length > 0) data.scenes = { ...sceneStates.current }
    onProgressRef.current(data)
  }
  const reportRef = useRef(report)
  reportRef.current = report

  useEffect(() => {
    scrollReady.current = false
    restored.current = true
    const frame = requestAnimationFrame(() => {
      const element = rootRef.current
      if (element !== null && initialStudy !== undefined) {
        const max = element.scrollHeight - element.clientHeight
        if (max > 0) element.scrollTop = initialStudy.scrollRatio * max
      }
      scrollReady.current = true
    })
    return () => cancelAnimationFrame(frame)
  }, [initialStudy])

  useEffect(() => {
    if (!restored.current) return
    report()
  }, [step, finished, fullscreen])

  useEffect(() => () => {
    if (scrollTimer.current !== null) clearTimeout(scrollTimer.current)
  }, [])

  // Responses arriving from the runtime (reload, another surface) count too.
  useEffect(() => {
    if (interaction?.responses === undefined) return
    setRecorded((previous) => {
      const next = new Set(previous)
      for (const response of interaction.responses) next.add(response.blockId)
      return next.size === previous.size ? previous : next
    })
  }, [interaction?.responses])

  const hooked = useMemo<BlockInteraction | undefined>(() => interaction === undefined ? undefined : {
    ...interaction,
    onRecorded: (blockId: string) => {
      interaction.onRecorded?.(blockId)
      setRecorded((previous) => {
        if (previous.has(blockId)) return previous
        const next = new Set(previous)
        next.add(blockId)
        return next
      })
    },
    sceneInitial: (blockId: string) => sceneStates.current[blockId],
    sceneProgress: (blockId: string, progress: SceneProgress) => {
      sceneStates.current[blockId] = progress
      reportRef.current()
    },
  }, [interaction])

  const onScroll = (): void => {
    if (!restored.current) return
    if (scrollTimer.current !== null) clearTimeout(scrollTimer.current)
    scrollTimer.current = setTimeout(() => reportRef.current(), 200)
  }

  if (blocks.length === 0) {
    return (
      <div className="dtx-study dtx-study-v2 dtx-study-empty">
        <div className="dtx-tab-empty">
          <span className="dtx-tab-empty-icon"><Icon name="book" size={30} /></span>
          <h2>{text.studyEmpty}</h2>
          <p>{text.studyEmptyBody}</p>
          <button type="button" className="dtx-secondary" onClick={onExit}>{text.studyExit}</button>
        </div>
      </div>
    )
  }

  // Without an interaction a practice block is read-only and must not trap the learner.
  const gated = (block: StoredBlock | undefined): boolean =>
    interaction !== undefined && block !== undefined && isPractice(block) && !recorded.has(block.id)
  const canAdvance = !gated(current)

  // A step is reachable if no earlier step is still waiting for an answer.
  const firstGate = blocks.findIndex((block) => gated(block))
  const railSteps: StudyRailStep[] = blocks.map((block, index) => ({
    label: typeLabel(block, lang),
    practice: isPractice(block),
    answered: recorded.has(block.id),
    reachable: firstGate < 0 || index <= firstGate,
  }))

  const scrollTop = (): void => { if (rootRef.current !== null) rootRef.current.scrollTop = 0 }
  const goTo = (index: number): void => {
    if (index < 0 || index >= blocks.length) return
    if (!railSteps[index]!.reachable) return
    setStep(index)
    setSheetOpen(false)
    scrollTop()
  }
  const goNext = (): void => {
    if (!canAdvance) return
    if (step >= blocks.length - 1) { setFinished(true); return }
    setStep((value) => value + 1)
    scrollTop()
  }
  const goPrev = (): void => {
    if (step === 0) return
    setStep((value) => value - 1)
    scrollTop()
  }

  const header = (
    <header className="dtx-study-v2-header">
      <button type="button" className="dtx-study-v2-back" onClick={onExit} aria-label={text.studyExit}>
        <Icon name="arrow-left" size={16} />
        <span className="dtx-study-v2-back-label">{text.studyExit}</span>
      </button>
      <div className="dtx-study-v2-breadcrumb">
        <span className="dtx-study-v2-eyebrow">{fullscreen ? text.studyFocus : `${text.studyFocus} · ${text.studyHalfScreen}`}</span>
        <span className="dtx-study-v2-trail">
          {[courseTitle, moduleTitle, code].filter((part): part is string => typeof part === 'string' && part.length > 0).map((part, index) => (
            <span key={index} className="dtx-study-v2-crumb">{index > 0 && <span className="dtx-study-v2-sep" aria-hidden="true">/</span>}{part}</span>
          ))}
        </span>
      </div>
      <div className="dtx-study-v2-header-actions">
        {onToggleFullscreen !== undefined && (
          <button type="button" className="dtx-study-v2-icon-btn dtx-study-layout" onClick={onToggleFullscreen} aria-label={fullscreen ? text.studyExitFullscreen : text.studyFullscreen} title={fullscreen ? text.studyExitFullscreen : text.studyFullscreen}>
            <Icon name={fullscreen ? 'contract' : 'expand'} size={16} />
            <span className="dtx-study-v2-icon-label">{fullscreen ? text.studyExitFullscreen : text.studyFullscreen}</span>
          </button>
        )}
        {onOpenChat !== undefined && (
          <button type="button" className="dtx-study-v2-icon-btn" onClick={onOpenChat} aria-label={text.backToChat} title={text.backToChat}>
            <Icon name="chat" size={16} />
          </button>
        )}
      </div>
    </header>
  )

  if (finished) {
    return (
      <div className="dtx-study dtx-study-v2" data-fullscreen={fullscreen ? 'true' : undefined}>
        {header}
        <div className="dtx-study-v2-scroll" ref={rootRef} onScroll={onScroll}>
          <div className="dtx-study-v2-complete dtx-study-done">
            <span className="dtx-study-v2-complete-icon"><Icon name="check" size={28} /></span>
            <p className="dtx-eyebrow">{text.studyFinishedEyebrow}</p>
            <h2>{text.studyFinishedTitle}</h2>
            <p>{text.studyFinishedBody}</p>
            <div className="dtx-study-facts">
              <span><b>{blocks.length}</b> {text.studyBlocks}</span>
              <span><b>{recorded.size}</b> {text.studyAnswered}</span>
              <span>{text.studyEvidenceKept}</span>
            </div>
            <div className="dtx-study-done-actions">
              <button type="button" className="dtx-primary" onClick={onExit}>{text.studyFinish}</button>
              {onOpenChat !== undefined && <button type="button" className="dtx-secondary" onClick={onOpenChat}>{text.backToChat}</button>}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="dtx-study dtx-study-v2" data-fullscreen={fullscreen ? 'true' : undefined}>
      {header}
      <div className="dtx-study-v2-progress-track" aria-hidden="true">
        <div className="dtx-study-v2-progress-fill" style={{ width: `${((step + 1) / blocks.length) * 100}%` }} />
      </div>

      <div className="dtx-study-v2-layout">
        <aside className="dtx-study-v2-rail-wrap">
          <StudyRail steps={railSteps} current={step} onSelect={goTo} lessonTitle={title} />
        </aside>

        <div className="dtx-study-v2-scroll" ref={rootRef} onScroll={onScroll}>
          <main className="dtx-study-v2-content">
            <div className="dtx-study-v2-lesson-title">
              <p className="dtx-study-v2-stepbar">
                <span>{text.studyStep(step + 1, blocks.length)}</span>
                {current !== undefined && <span>{typeLabel(current, lang)}</span>}
              </p>
              <h1>{title}</h1>
            </div>
            {current !== undefined && (
              <article className="dtx-study-v2-block dtx-study-card" aria-live="polite">
                <LessonBody key={current.id} blocks={[current]} interaction={hooked} />
              </article>
            )}
            {current !== undefined && isKnownBlock(current) && current.type === 'check' && onOpenChat !== undefined && (
              <button type="button" className="dtx-secondary dtx-study-chat" onClick={onOpenChat}>{text.studyOpenChat}</button>
            )}
          </main>
        </div>
      </div>

      <StudyNavFooter
        currentStep={step + 1}
        totalSteps={blocks.length}
        stepLabel={current === undefined ? undefined : typeLabel(current, lang)}
        onPrevious={goPrev}
        onNext={goNext}
        onFinish={goNext}
        canAdvance={canAdvance}
        onOpenSteps={() => setSheetOpen(true)}
      />

      {sheetOpen && (
        <div className="dtx-study-sheet" role="dialog" aria-modal="true" aria-label={text.studySteps}>
          <button type="button" className="dtx-study-sheet-scrim" aria-label={text.studyExit} onClick={() => setSheetOpen(false)} />
          <div className="dtx-study-sheet-panel">
            <div className="dtx-study-sheet-grip" aria-hidden="true" />
            <button type="button" className="dtx-study-sheet-close" onClick={() => setSheetOpen(false)} aria-label="Close"><Icon name="close" size={16} /></button>
            <StudyRail steps={railSteps} current={step} onSelect={goTo} lessonTitle={title} variant="sheet" />
          </div>
        </div>
      )}
    </div>
  )
}
