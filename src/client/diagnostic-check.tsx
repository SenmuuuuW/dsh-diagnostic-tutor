/** Diagnostic Check — Direction C quiz component with hints and tutor handoff */
import { useState, useRef, useEffect, useId, type ReactNode } from 'react'
import { Icon } from './design-icons.jsx'
import { useDesignText } from './design-text.js'
import { useLang } from './i18n.js'

export interface CheckOption {
  id: string
  label: string
  explanation?: string
}

export interface DiagnosticCheckProps {
  questionText: string
  options: readonly CheckOption[]
  onSubmit: (optionId: string) => void
  submitted?: string | undefined
  feedback?: { correct: boolean; message: string } | undefined
  hint?: string | undefined
  onRevealHint?: (() => void) | undefined
  hintRevealed?: boolean | undefined
  compact?: boolean | undefined
  onOpenTutor?: (() => void) | undefined
}

export function DiagnosticCheck({
  questionText,
  options,
  onSubmit,
  submitted,
  feedback,
  hint,
  onRevealHint,
  hintRevealed,
  compact = false,
  onOpenTutor,
}: DiagnosticCheckProps): ReactNode {
  const text = useDesignText()
  const lang = useLang()
  const [selected, setSelected] = useState<string | null>(null)
  const uid = useId()
  const feedbackRef = useRef<HTMLDivElement>(null)

  const isSubmitted = submitted !== undefined
  const isCorrect = feedback?.correct === true

  // Focus management: when feedback appears, announce it
  useEffect(() => {
    if (isSubmitted && feedbackRef.current) {
      feedbackRef.current.focus({ preventScroll: true })
      feedbackRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
  }, [isSubmitted])

  const handleOptionClick = (optionId: string) => {
    if (isSubmitted) return
    setSelected(optionId)
  }

  const handleSubmit = () => {
    if (selected === null || isSubmitted) return
    onSubmit(selected)
  }

  const canRevealHint = hint !== undefined && !hintRevealed && !isSubmitted

  return (
    <div className={`dtx-diagnostic-check ${compact ? 'dtx-diagnostic-check-compact' : ''}`}>
      <div className="dtx-check-question">
        <p className="dtx-check-question-text">{questionText}</p>
      </div>

      <div className="dtx-check-options" role="group" aria-labelledby={`${uid}-options`}>
        <p id={`${uid}-options`} className="sr-only">
          {text.selectAnswer ?? 'Select an answer'}
        </p>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => handleOptionClick(option.id)}
            disabled={isSubmitted}
            data-selected={selected === option.id}
            data-submitted={submitted === option.id}
            data-correct={submitted === option.id && isCorrect}
            data-incorrect={submitted === option.id && !isCorrect}
            className="dtx-check-option"
          >
            <span className="dtx-check-option-radio">
              {submitted === option.id && (
                <Icon
                  name={isCorrect ? 'check' : 'x'}
                  size={16}
                  className="dtx-check-option-icon"
                />
              )}
            </span>
            <span className="dtx-check-option-label">{option.label}</span>
          </button>
        ))}
      </div>

      {!isSubmitted && selected !== null && (
        <div className="dtx-check-actions">
          <button
            type="button"
            onClick={handleSubmit}
            className="dtx-primary"
          >
            {text.submit ?? 'Submit'}
          </button>
        </div>
      )}

      {isSubmitted && feedback && (
        <div
          ref={feedbackRef}
          className="dtx-check-feedback"
          data-correct={isCorrect}
          tabIndex={-1}
        >
          <div className="dtx-check-feedback-icon">
            <Icon
              name={isCorrect ? 'check' : 'alert-circle'}
              size={20}
              className={isCorrect ? 'dtx-check-feedback-success' : 'dtx-check-feedback-error'}
            />
          </div>
          <div className="dtx-check-feedback-content">
            <p className="dtx-check-feedback-message">{feedback.message}</p>
            {!isCorrect && hint && !hintRevealed && canRevealHint && (
              <button
                type="button"
                onClick={onRevealHint}
                className="dtx-check-hint-btn"
              >
                <Icon name="lightbulb" size={14} />
                {text.showHint ?? 'Show hint'}
              </button>
            )}
          </div>
        </div>
      )}

      {hintRevealed && hint && (
        <div className="dtx-check-hint">
          <Icon name="lightbulb" size={16} className="dtx-check-hint-icon" />
          <p className="dtx-check-hint-text">{hint}</p>
        </div>
      )}

      {isSubmitted && onOpenTutor && (
        <div className="dtx-check-tutor">
          <button
            type="button"
            onClick={onOpenTutor}
            className="dtx-check-tutor-btn"
          >
            <Icon name="message-square" size={14} />
            {text.askTutor ?? 'Ask the Tutor'}
          </button>
        </div>
      )}
    </div>
  )
}
