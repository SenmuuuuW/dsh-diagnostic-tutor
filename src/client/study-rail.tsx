/** Study Rail — step navigator sidebar for Direction C layout */
import { useMemo, type ReactNode } from 'react'
import { Icon } from './design-icons.jsx'
import { useDesignText } from './design-text.js'

export interface StudyRailProps {
  currentStep: number
  totalSteps: number
  onSelectStep: (step: number) => void
  lessonTitle?: string | undefined
}

export function StudyRail({ currentStep, totalSteps, onSelectStep, lessonTitle }: StudyRailProps): ReactNode {
  const text = useDesignText()

  const steps = useMemo(() => {
    return Array.from({ length: totalSteps }, (_, i) => i + 1)
  }, [totalSteps])

  return (
    <aside className="dtx-study-rail" aria-label={text.lessonSteps ?? 'Lesson steps'}>
      {lessonTitle && (
        <div className="dtx-study-rail-header">
          <p className="dtx-study-rail-title">{lessonTitle}</p>
          <p className="dtx-study-rail-count">
            {currentStep}/{totalSteps}
          </p>
        </div>
      )}

      <nav className="dtx-study-rail-nav">
        {steps.map((step) => (
          <button
            key={step}
            type="button"
            onClick={() => onSelectStep(step)}
            aria-current={step === currentStep ? 'step' : undefined}
            data-step={step}
            data-active={step === currentStep}
            className="dtx-study-rail-step"
          >
            <span className="dtx-study-rail-step-number">{step}</span>
            {step < currentStep && (
              <Icon name="check" size={16} className="dtx-study-rail-step-icon" />
            )}
          </button>
        ))}
      </nav>
    </aside>
  )
}
