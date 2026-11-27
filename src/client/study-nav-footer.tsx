/**
 * Study navigation footer — Direction C previous / position / next controls.
 *
 * Learner-driven only: the primary button is disabled while the current step
 * still needs an answer, and nothing here advances on its own.
 */
import { type ReactNode } from 'react'
import { Icon } from './design-icons.jsx'
import { useDesignText } from './design-text.js'

export interface StudyNavFooterProps {
  currentStep: number
  totalSteps: number
  /** Short label for the current block type, e.g. "Practice". */
  stepLabel?: string | undefined
  onPrevious: () => void
  onNext: () => void
  onFinish: () => void
  /** False while the current step needs an answer that has not been recorded. */
  canAdvance: boolean
  /** Opens the mobile step sheet; only rendered when provided. */
  onOpenSteps?: (() => void) | undefined
}

export function StudyNavFooter({
  currentStep, totalSteps, stepLabel, onPrevious, onNext, onFinish, canAdvance, onOpenSteps,
}: StudyNavFooterProps): ReactNode {
  const text = useDesignText()
  const isFirst = currentStep <= 1
  const isLast = currentStep >= totalSteps
  return (
    <footer className="dtx-study-nav-footer">
      <div className="dtx-study-nav-footer-inner">
        <button type="button" onClick={onPrevious} disabled={isFirst} className="dtx-study-nav-footer-btn dtx-study-nav-footer-btn-prev">
          <Icon name="arrow-left" size={16} />
          <span>{text.studyPrevious}</span>
        </button>

        <div className="dtx-study-nav-footer-progress">
          {onOpenSteps !== undefined
            ? (
              <button type="button" className="dtx-study-nav-footer-steps" onClick={onOpenSteps} aria-haspopup="dialog">
                <Icon name="layers" size={14} />
                <span>{text.studyStep(currentStep, totalSteps)}</span>
              </button>
            )
            : <span className="dtx-study-nav-footer-step">{text.studyStep(currentStep, totalSteps)}</span>}
          {stepLabel !== undefined && <span className="dtx-study-nav-footer-kind">{stepLabel}</span>}
          {!canAdvance && <span className="dtx-study-nav-footer-hint" role="note">{text.studyAnswerFirst}</span>}
        </div>

        <button
          type="button"
          onClick={isLast ? onFinish : onNext}
          disabled={!canAdvance}
          className="dtx-study-nav-footer-btn dtx-study-nav-footer-btn-next dtx-primary"
        >
          <span>{isLast ? text.studyFinish : text.studyContinue}</span>
          <Icon name={isLast ? 'check' : 'arrow-right'} size={16} />
        </button>
      </div>
    </footer>
  )
}
