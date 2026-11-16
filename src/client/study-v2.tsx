/**
 * v1.2 Interactive Study — focused learning canvas with contextual navigation
 *
 * Redesigned for immersive, distraction-free learning:
 * - Content-first layout with generous reading space
 * - Minimal but clear navigation context
 * - Smooth block transitions
 * - Clear Continue action
 * - Progress indicator without clutter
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

function isInteractive(block: StoredBlock): boolean {
  return isKnownBlock(block) && (block.type === 'quiz' || block.type === 'flashcard')
}

function typeLabel(block: StoredBlock, lang: 'en' | 'zh'): string {
  if (!isKnownBlock(block)) return lang === 'zh' ? '未知内容' : 'Unknown'
  return TYPE_LABELS[block.type]?.[lang] ?? block.type
}

export function StudySessionV2({
  title,
  courseTitle,
  moduleTitle,
  code,
  blocks,
  interaction,
  onExit,
  onOpenChat,
  fullscreen = false,
  onToggleFullscreen,
  initialStudy,
  onProgress,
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
  const [recorded, setRecorded] = useState<Set<string>>(
    () => new Set((interaction?.responses ?? []).map((response) => response.blockId))
  )

  const sceneStates = useRef<Record<string, SceneProgress>>({ ...(initialStudy?.scenes ?? {}) })
  const current = blocks[step]
  const rootRef = useRef<HTMLDivElement>(null)
  const onProgressRef = useRef(onProgress)
  onProgressRef.current = onProgress

  const live = useRef({ step, finished, fullscreen, scenes: sceneStates.current })
  live.current = { step, finished, fullscreen, scenes: sceneStates.current }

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
    const progressData: StudyProgressInput = {
      blockId: block.id,
      stepIndex: state.step,
      scrollRatio: scrollRatio(),
      fullscreen: state.fullscreen,
      finished: state.finished,
    }
    if (Object.keys(state.scenes).length > 0) {
      progressData.scenes = state.scenes
    }
    onProgressRef.current(progressData)
  }
  const reportRef = useRef<(() => void) | undefined>(undefined)
  reportRef.current = report

  useEffect(() => {
    // Mark the surface live synchronously so the first progress report is not
    // lost in tests or in a hidden tab; restore the scroll position on the frame.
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

  const onScroll = (): void => {
    if (!restored.current) return
    if (scrollTimer.current !== null) clearTimeout(scrollTimer.current)
    scrollTimer.current = setTimeout(report, 200)
  }

  const canGoNext = (): boolean => {
    if (current === undefined) return false
    if (isInteractive(current) && !recorded.has(current.id)) return false
    return step < blocks.length - 1
  }

  const canGoPrev = (): boolean => step > 0

  const goNext = (): void => {
    if (!canGoNext()) return
    setStep((prev) => Math.min(prev + 1, blocks.length - 1))
    if (rootRef.current) rootRef.current.scrollTop = 0
  }

  const goPrev = (): void => {
    if (!canGoPrev()) return
    setStep((prev) => Math.max(prev - 1, 0))
    if (rootRef.current) rootRef.current.scrollTop = 0
  }

  const finish = (): void => {
    setFinished(true)
    report()
  }

  useEffect(() => {
    if (interaction?.responses === undefined) return
    setRecorded(new Set(interaction.responses.map((r) => r.blockId)))
  }, [interaction?.responses])

  const onSceneChange = (blockId: string, progress: SceneProgress): void => {
    sceneStates.current[blockId] = progress
  }

  const blockInteraction: BlockInteraction | undefined =
    interaction && current
      ? ({
          ...interaction,
          onSceneChange,
        } as BlockInteraction)
      : undefined

  const isLastBlock = step === blocks.length - 1
  const needsAnswer = current !== undefined && isInteractive(current) && !recorded.has(current.id)

  return (
    <div className="dtx-study dtx-study-v2" data-fullscreen={fullscreen}>
      {/* Compact header */}
      <header className="dtx-study-v2-header">
        <button type="button" className="dtx-study-v2-back" onClick={onExit}>
          <Icon name="arrow-left" size={16} />
          <span>{text.studyExit}</span>
        </button>

        <div className="dtx-study-v2-breadcrumb">
          <span className="dtx-study-v2-eyebrow">{fullscreen ? text.studyFocus : `${text.studyFocus} · ${text.studyHalfScreen}`}</span>
          {courseTitle && <span className="dtx-study-v2-course">{courseTitle}</span>}
          {moduleTitle && (
            <>
              <span className="dtx-study-v2-sep">/</span>
              <span className="dtx-study-v2-module">{moduleTitle}</span>
            </>
          )}
          {code && (
            <>
              <span className="dtx-study-v2-sep">/</span>
              <span className="dtx-study-v2-code">{code}</span>
            </>
          )}
        </div>

        <div className="dtx-study-v2-header-actions">
          {onToggleFullscreen && (
            <button
              type="button"
              className="dtx-study-v2-icon-btn"
              onClick={onToggleFullscreen}
              aria-label={fullscreen ? text.studyExitFullscreen : text.studyFullscreen}
            >
              <Icon name={fullscreen ? 'contract' : 'expand'} size={16} />
            </button>
          )}
          {onOpenChat && (
            <button type="button" className="dtx-study-v2-icon-btn" onClick={onOpenChat} aria-label={text.backToChat}>
              <Icon name="book" size={16} />
            </button>
          )}
        </div>
      </header>

      {/* Progress indicator */}
      <div className="dtx-study-v2-progress-track">
        <div className="dtx-study-v2-progress-fill" style={{ width: `${((step + 1) / blocks.length) * 100}%` }} />
      </div>

      {/* Main content area */}
      <div className="dtx-study-v2-scroll" ref={rootRef} onScroll={onScroll}>
        <div className="dtx-study-v2-content">
          <div className="dtx-study-v2-lesson-title">
            <p className="dtx-study-v2-stepbar">
              <span>{text.studyStep(step + 1, blocks.length)}</span>
              {current !== undefined && <span>{typeLabel(current, lang)}</span>}
            </p>
            <h1>{title}</h1>
          </div>

          {current !== undefined ? (
            <div className="dtx-study-v2-block dtx-study-card">
              <LessonBody blocks={[current] as readonly StoredBlock[]} interaction={blockInteraction} />
            </div>
          ) : null}

          {finished && isLastBlock && (
            <div className="dtx-study-v2-complete">
              <div className="dtx-study-v2-complete-icon">
                <Icon name="check" size={32} />
              </div>
              <h2>{text.studyFinishedTitle}</h2>
              <p>{text.studyFinishedBody}</p>
              <button type="button" className="dtx-primary" onClick={onExit}>
                {text.studyFinish}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom navigation */}
      <footer className="dtx-study-v2-footer">
        <div className="dtx-study-v2-footer-inner">
          <button
            type="button"
            className="dtx-study-v2-nav-btn"
            onClick={goPrev}
            disabled={!canGoPrev()}
            aria-label={text.studyPrevious}
          >
            <Icon name="arrow-left" size={16} />
            <span>{text.studyPrevious}</span>
          </button>

          <div className="dtx-study-v2-position">
            <span className="dtx-study-v2-position-current">{step + 1}</span>
            <span className="dtx-study-v2-position-sep">/</span>
            <span className="dtx-study-v2-position-total">{blocks.length}</span>
            {current !== undefined && <span className="dtx-study-v2-position-label">{typeLabel(current, lang)}</span>}
          </div>

          {!finished && isLastBlock ? (
            <button type="button" className="dtx-primary" onClick={finish} disabled={needsAnswer}>
              <span>{text.studyFinish}</span>
              <Icon name="check" size={16} />
            </button>
          ) : (
            <button
              type="button"
              className="dtx-study-v2-nav-btn dtx-study-v2-nav-next"
              onClick={goNext}
              disabled={!canGoNext()}
              aria-label={text.studyContinue}
            >
              <span>{needsAnswer ? text.studyAnswerFirst : text.studyContinue}</span>
              <Icon name="arrow-right" size={16} />
            </button>
          )}
        </div>
      </footer>
    </div>
  )
}
