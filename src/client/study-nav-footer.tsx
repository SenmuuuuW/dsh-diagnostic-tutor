/** Study Navigation Footer — previous/next step controls for Direction C layout */
import { type ReactNode } from 'react'
import { Icon } from './design-icons.jsx'
import { useDesignText } from './design-text.js'

export interface StudyNavFooterProps {
  currentStep: number
  totalSteps: number
  onPrevious?: (() => void) | undefined
  onNext?: (() => void) | undefined
  onContinue?: (() => void) | undefined
  hasInteractive: boolean
}

export function StudyNavFooter({
  currentStep,
  totalSteps,
  onPrevious,
  onNext,
  onContinue,
  hasInteractive,
}: StudyNavFooterProps): ReactNode {
  const text = useDesignText()
  const isFirst = currentStep <= 1
  const isLast = currentStep >= totalSteps
  const canContinue = hasInteractive || isLast

  return (
    <footer className="dtx-study-nav-footer">
      <div className="dtx-study-nav-footer-inner">
        <button
          type="button"
          onClick={onPrevious}
          disabled={isFirst}
          className="dtx-study-nav-footer-btn dtx-study-nav-footer-btn-prev"
          aria-label={text.stepPrevious ?? 'Previous step'}
        >
          <Icon name="arrow-left" size={16} />
          <span>{text.previous ?? 'Previous'}</span>
        </button>

        <div className="dtx-study-nav-footer-progress">
          <span className="dtx-study-nav-footer-step">
            Step <strong>{currentStep}</strong> of {totalSteps}
          </span>
        </div>

        {canContinue && onContinue && (
          <button
            type="button"
            onClick={onContinue}
            className="dtx-study-nav-footer-btn dtx-study-nav-footer-btn-continue dtx-primary"
            aria-label={isLast ? (text.finish ?? 'Finish') : (text.continue ?? 'Continue')}
          >
            <span>{isLast ? (text.finish ?? 'Finish') : (text.continue ?? 'Continue')}</span>
            <Icon name="arrow-right" size={16} />
          </button>
        )}

        {!isLast && onNext && (
          <button
            type="button"
            onClick={onNext}
            className="dtx-study-nav-footer-btn dtx-study-nav-footer-btn-next"
            aria-label={text.stepNext ?? 'Next step'}
          >
            <span>{text.next ?? 'Next'}</span>
            <Icon name="arrow-right" size={16} />
          </button>
        )}
      </div>
    </footer>
  )
}
