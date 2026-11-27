/**
 * Diagnostic Check — Direction C presentation of a single multiple-choice quiz
 * question.
 *
 * Evidence semantics are unchanged from the plain quiz renderer:
 * - choices are real radio inputs, so keyboard, screen readers and existing
 *   selectors behave exactly as before;
 * - nothing is submitted until the learner presses the record button;
 * - the stored answer key is never consulted, so the UI never claims an answer
 *   is correct or incorrect — judgement belongs to the tutor;
 * - a recorded response is shown as recorded and locked.
 */
import { useId, type ReactNode } from 'react'

export interface DiagnosticCheckOption {
  value: string
  label: ReactNode
}

export interface DiagnosticCheckProps {
  /** Stable radio group name, normally `${blockId}-${questionId}`. */
  name: string
  prompt: ReactNode
  options: readonly DiagnosticCheckOption[]
  /** Current choice (unsent selection or the recorded value). */
  chosen: string
  onChoose: (value: string) => void
  /** True once the runtime has recorded a response for this block. */
  recorded: boolean
  /** No interaction available: read-only, answered in chat. */
  readOnly: boolean
  busy: boolean
  error: string
  onSubmit: () => void
  labels: {
    eyebrow: string
    submit: string
    recorded: string
    readOnly: string
  }
}

export function DiagnosticCheck({
  name, prompt, options, chosen, onChoose, recorded, readOnly, busy, error, onSubmit, labels,
}: DiagnosticCheckProps): ReactNode {
  const uid = useId()
  const locked = recorded || readOnly
  return (
    <div className="dtx-diagnostic-check" data-state={recorded ? 'recorded' : readOnly ? 'read-only' : 'open'}>
      <p className="dtx-check-eyebrow">{labels.eyebrow}</p>
      <p className="dtx-check-question-text" id={`${uid}-prompt`}>{prompt}</p>
      <div className="dtx-check-options" role="radiogroup" aria-labelledby={`${uid}-prompt`}>
        {options.map((option, index) => (
          <label
            key={option.value}
            className="dtx-check-option"
            data-selected={chosen === option.value ? 'true' : undefined}
            data-recorded={recorded && chosen === option.value ? 'true' : undefined}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={chosen === option.value}
              disabled={locked}
              onChange={() => onChoose(option.value)}
            />
            <span className="dtx-check-option-key" aria-hidden="true">{String.fromCharCode(65 + index)}</span>
            <span className="dtx-check-option-label">{option.label}</span>
          </label>
        ))}
      </div>
      {readOnly
        ? <p className="dt-caption">{labels.readOnly}</p>
        : recorded
          ? <p className="dtx-check-feedback dt-quiz-recorded" role="status">{labels.recorded}</p>
          : (
            <div className="dtx-check-actions">
              <button type="button" className="dt-secondary dtx-check-submit" disabled={busy || chosen === ''} onClick={onSubmit}>
                {labels.submit}
              </button>
            </div>
          )}
      {error !== '' && <p className="dt-caption" role="alert">{error}</p>}
    </div>
  )
}
