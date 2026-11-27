/**
 * Study rail — Direction C lesson-step navigator.
 *
 * Rendered as a sidebar on desktop and inside a bottom sheet on mobile. A step
 * past an unanswered practice block is not reachable: the rail can revisit
 * steps, but it can never skip the evidence gate that Continue enforces.
 */
import { type ReactNode } from 'react'
import { Icon } from './design-icons.jsx'
import { useDesignText } from './design-text.js'

export interface StudyRailStep {
  label: string
  /** True for quiz / flashcard steps that need a recorded answer. */
  practice: boolean
  /** True once a practice step has a recorded answer. */
  answered: boolean
  reachable: boolean
}

export interface StudyRailProps {
  steps: readonly StudyRailStep[]
  /** Zero-based index of the current step. */
  current: number
  onSelect: (index: number) => void
  lessonTitle: string
  variant?: 'sidebar' | 'sheet'
}

export function StudyRail({ steps, current, onSelect, lessonTitle, variant = 'sidebar' }: StudyRailProps): ReactNode {
  const text = useDesignText()
  return (
    <nav className="dtx-study-rail" data-variant={variant} aria-label={text.studySteps}>
      <div className="dtx-study-rail-header">
        <p className="dtx-study-rail-eyebrow">{text.studySteps}</p>
        <p className="dtx-study-rail-title">{lessonTitle}</p>
        <p className="dtx-study-rail-count">{text.studyStep(current + 1, steps.length)}</p>
      </div>
      <ol className="dtx-study-rail-nav">
        {steps.map((step, index) => {
          const state = index === current ? 'current' : index < current ? 'visited' : 'ahead'
          return (
            <li key={index}>
              <button
                type="button"
                onClick={() => onSelect(index)}
                disabled={!step.reachable}
                aria-current={index === current ? 'step' : undefined}
                data-state={state}
                className="dtx-study-rail-step"
              >
                <span className="dtx-study-rail-step-number" aria-hidden="true">
                  {state === 'visited' && (!step.practice || step.answered) ? <Icon name="check" size={13} /> : index + 1}
                </span>
                <span className="dtx-study-rail-step-label">{step.label}</span>
                {step.practice && <span className="dtx-study-rail-step-tag" data-answered={step.answered ? 'true' : undefined}>{step.answered ? '✓' : '?'}</span>}
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
