/** v1.2 Interactive Study Styles — focused learning canvas */
export const STUDY_V2_CSS = `
/* ---------- v1.2 Interactive Study ---------- */
.dtx-study-v2 {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--dt-bg, #ffffff);
}

/* Layout container for Direction C (rail + content) */
.dtx-study-v2-layout {
  display: flex;
  flex: 1;
  min-height: 0;
  background: var(--dt-bg, #ffffff);
}

.dtx-study-v2[data-fullscreen="true"] {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
}

/* Header */
.dtx-study-v2-header {
  display: flex;
  align-items: center;
  gap: var(--dt-space-4, 16px);
  padding: var(--dt-space-4, 16px) var(--dt-space-6, 24px);
  border-bottom: 1px solid var(--dt-border, #e3e6ea);
  background: var(--dt-bg, #ffffff);
  flex-shrink: 0;
}

.dtx-study-v2-back {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: var(--dt-radius, 10px);
  background: transparent;
  color: var(--dt-text, #1c1f23);
  cursor: pointer;
  transition: background var(--dt-transition, 150ms ease);
}

.dtx-study-v2-back:hover {
  background: var(--dt-surface, #f7f8fa);
}

.dtx-study-v2-back:focus-visible {
  outline: 2px solid var(--dt-focus-ring, var(--dt-brand));
  outline-offset: 2px;
}

.dtx-study-v2-breadcrumb {
  flex: 1;
  display: flex;
  align-items: center;
  gap: var(--dt-space-2, 8px);
  font-size: var(--dt-text-sm, 12px);
  color: var(--dt-muted, #6b7280);
  overflow: hidden;
}

.dtx-study-v2-course,
.dtx-study-v2-module,
.dtx-study-v2-code {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dtx-study-v2-sep {
  color: var(--dt-border-strong, #c5c9d0);
  flex-shrink: 0;
}

.dtx-study-v2-header-actions {
  display: flex;
  align-items: center;
  gap: var(--dt-space-2, 8px);
}

.dtx-study-v2-icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: var(--dt-radius, 10px);
  background: transparent;
  color: var(--dt-text, #1c1f23);
  cursor: pointer;
  transition: background var(--dt-transition, 150ms ease);
}

.dtx-study-v2-icon-btn:hover {
  background: var(--dt-surface, #f7f8fa);
}

.dtx-study-v2-icon-btn:focus-visible {
  outline: 2px solid var(--dt-focus-ring, var(--dt-brand));
  outline-offset: 2px;
}

/* Progress Track */
.dtx-study-v2-progress-track {
  height: 3px;
  background: var(--dt-surface, #f7f8fa);
  flex-shrink: 0;
  position: relative;
}

.dtx-study-v2-progress-fill {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  background: var(--dt-brand, #4d6bfe);
  transition: width var(--dt-transition-slow, 250ms ease);
}

/* Main Content */
.dtx-study-v2-scroll {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
}

.dtx-study-v2-content {
  max-width: 720px;
  margin: 0 auto;
  padding: var(--dt-space-12, 48px) var(--dt-space-6, 24px) var(--dt-space-16, 64px);
}

.dtx-study-v2-lesson-title {
  margin-bottom: var(--dt-space-8, 32px);
}

.dtx-study-v2-lesson-title h1 {
  margin: 0;
  font-size: var(--dt-text-3xl, 28px);
  font-weight: var(--dt-weight-semibold, 600);
  line-height: var(--dt-leading-tight, 1.3);
  letter-spacing: -0.025em;
  color: var(--dt-text, #1c1f23);
}

.dtx-study-v2-block {
  margin-bottom: var(--dt-space-8, 32px);
}

/* Completion State */
.dtx-study-v2-complete {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: var(--dt-space-12, 48px) var(--dt-space-6, 24px);
}

.dtx-study-v2-complete-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  border-radius: var(--dt-radius-xl, 16px);
  background: var(--dt-brand, #4d6bfe);
  color: var(--dt-on-accent, #ffffff);
  margin-bottom: var(--dt-space-6, 24px);
}

.dtx-study-v2-complete h2 {
  margin: 0 0 var(--dt-space-3, 12px);
  font-size: var(--dt-text-2xl, 22px);
  font-weight: var(--dt-weight-semibold, 600);
  color: var(--dt-text, #1c1f23);
}

.dtx-study-v2-complete p {
  margin: 0 0 var(--dt-space-6, 24px);
  font-size: var(--dt-text-md, 14px);
  line-height: var(--dt-leading-relaxed, 1.7);
  color: var(--dt-muted, #6b7280);
  max-width: 48ch;
}

/* Footer */
.dtx-study-v2-footer {
  border-top: 1px solid var(--dt-border, #e3e6ea);
  background: var(--dt-bg, #ffffff);
  padding: var(--dt-space-4, 16px) var(--dt-space-6, 24px);
  flex-shrink: 0;
}

.dtx-study-v2-footer-inner {
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--dt-space-4, 16px);
}

.dtx-study-v2-nav-btn {
  display: flex;
  align-items: center;
  gap: var(--dt-space-2, 8px);
  padding: var(--dt-space-2, 8px) var(--dt-space-3, 12px);
  border: 1px solid var(--dt-border, #e3e6ea);
  border-radius: var(--dt-radius, 10px);
  background: var(--dt-bg, #ffffff);
  color: var(--dt-text, #1c1f23);
  font-size: var(--dt-text-sm, 12px);
  font-weight: var(--dt-weight-medium, 550);
  cursor: pointer;
  transition: all var(--dt-transition, 150ms ease);
}

.dtx-study-v2-nav-btn:hover:not(:disabled) {
  border-color: var(--dt-brand-line, #9daffd);
  background: var(--dt-hover-bg, color-mix(in srgb, var(--dt-brand) 6%, var(--dt-bg)));
}

.dtx-study-v2-nav-btn:focus-visible {
  outline: 2px solid var(--dt-focus-ring, var(--dt-brand));
  outline-offset: 2px;
}

.dtx-study-v2-nav-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.dtx-study-v2-nav-next {
  margin-left: auto;
}

.dtx-study-v2-position {
  display: flex;
  align-items: baseline;
  gap: var(--dt-space-1, 4px);
  font-size: var(--dt-text-sm, 12px);
  color: var(--dt-muted, #6b7280);
}

.dtx-study-v2-position-current {
  font-size: var(--dt-text-lg, 16px);
  font-weight: var(--dt-weight-semibold, 600);
  color: var(--dt-text, #1c1f23);
  font-variant-numeric: tabular-nums;
}

.dtx-study-v2-position-sep {
  color: var(--dt-border-strong, #c5c9d0);
}

.dtx-study-v2-position-total {
  font-weight: var(--dt-weight-medium, 550);
  font-variant-numeric: tabular-nums;
}

.dtx-study-v2-position-label {
  margin-left: var(--dt-space-2, 8px);
  padding-left: var(--dt-space-2, 8px);
  border-left: 1px solid var(--dt-border, #e3e6ea);
}

/* Responsive */
@media (max-width: 640px) {
  .dtx-study-v2-content {
    padding: var(--dt-space-8, 32px) var(--dt-space-4, 16px) var(--dt-space-12, 48px);
  }

  .dtx-study-v2-header {
    padding: var(--dt-space-3, 12px) var(--dt-space-4, 16px);
  }

  .dtx-study-v2-footer {
    padding: var(--dt-space-3, 12px) var(--dt-space-4, 16px);
  }

  .dtx-study-v2-footer-inner {
    flex-wrap: wrap;
  }

  .dtx-study-v2-position {
    order: -1;
    width: 100%;
    justify-content: center;
    padding-bottom: var(--dt-space-2, 8px);
  }

  .dtx-study-v2-nav-btn span {
    display: none;
  }

  .dtx-study-v2-nav-next {
    margin-left: 0;
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .dtx-study-v2-nav-btn,
  .dtx-study-v2-icon-btn,
  .dtx-study-v2-back,
  .dtx-study-v2-progress-fill {
    transition: none !important;
  }
}

/* ---------- Study Rail (Direction C) ---------- */
.dtx-study-rail {
  display: flex;
  flex-direction: column;
  gap: var(--dt-space-lg, 16px);
  padding: var(--dt-space-lg, 16px);
  width: 220px;
  border-right: 1px solid var(--dt-border, #e5e7eb);
  background: var(--dt-surface, #f7f8fa);
  overflow-y: auto;
  flex-shrink: 0;
}

.dtx-study-rail-header {
  padding: 0 var(--dt-space-sm, 8px);
}

.dtx-study-rail-title {
  margin: 0;
  font-size: var(--dt-text-xs, 11px);
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--dt-muted, #6b7280);
  line-height: 1.4;
}

.dtx-study-rail-count {
  margin: var(--dt-space-xs, 4px) 0 0;
  font-size: var(--dt-text-sm, 13px);
  font-weight: 500;
  color: var(--dt-text, #111827);
  font-variant-numeric: tabular-nums;
}

.dtx-study-rail-nav {
  display: flex;
  flex-direction: column;
  gap: var(--dt-space-sm, 8px);
}

.dtx-study-rail-step {
  display: flex;
  align-items: center;
  gap: var(--dt-space-sm, 8px);
  padding: var(--dt-space-sm, 8px);
  min-height: 36px;
  border: 1px solid transparent;
  border-radius: var(--dt-radius-sm, 8px);
  background: transparent;
  color: var(--dt-muted, #6b7280);
  font-size: var(--dt-text-sm, 13px);
  font-weight: 500;
  cursor: pointer;
  transition: all var(--dt-transition, 150ms ease);
}

.dtx-study-rail-step:hover {
  background: var(--dt-bg, #fff);
  color: var(--dt-text, #111827);
}

.dtx-study-rail-step[data-active="true"] {
  background: var(--dt-brand, #2563eb);
  color: white;
  border-color: var(--dt-brand, #2563eb);
}

.dtx-study-rail-step:focus-visible {
  outline: 2px solid var(--dt-brand, #2563eb);
  outline-offset: -2px;
}

.dtx-study-rail-step-number {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: var(--dt-radius-sm, 8px);
  background: currentColor;
  color: var(--dt-surface, #f7f8fa);
  font-variant-numeric: tabular-nums;
  opacity: 0.3;
}

.dtx-study-rail-step[data-active="true"] .dtx-study-rail-step-number {
  background: rgba(255, 255, 255, 0.2);
  opacity: 1;
}

.dtx-study-rail-step-icon {
  margin-left: auto;
  color: var(--dt-muted, #6b7280);
}

.dtx-study-rail-step[data-active="true"] .dtx-study-rail-step-icon {
  color: white;
}

/* ---------- Study Navigation Footer (Direction C) ---------- */
.dtx-study-nav-footer {
  border-top: 1px solid var(--dt-border, #e5e7eb);
  background: var(--dt-bg, #fff);
  padding: var(--dt-space-lg, 16px);
  flex-shrink: 0;
}

.dtx-study-nav-footer-inner {
  max-width: 750px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: var(--dt-space-lg, 16px);
  flex-wrap: wrap;
}

.dtx-study-nav-footer-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--dt-space-sm, 8px);
  padding: var(--dt-space-sm, 8px) var(--dt-space-md, 12px);
  min-height: 36px;
  border: 1px solid var(--dt-border, #e5e7eb);
  border-radius: var(--dt-radius-sm, 8px);
  background: transparent;
  color: var(--dt-text, #111827);
  font-size: var(--dt-text-sm, 13px);
  font-weight: 500;
  cursor: pointer;
  transition: all var(--dt-transition, 150ms ease);
}

.dtx-study-nav-footer-btn:hover:not(:disabled) {
  border-color: var(--dt-brand, #2563eb);
  background: color-mix(in srgb, var(--dt-brand) 5%, var(--dt-bg));
}

.dtx-study-nav-footer-btn:focus-visible {
  outline: 2px solid var(--dt-brand, #2563eb);
  outline-offset: 2px;
}

.dtx-study-nav-footer-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.dtx-study-nav-footer-btn-continue {
  margin-left: auto;
}

.dtx-study-nav-footer-progress {
  flex: 1;
  text-align: center;
  font-size: var(--dt-text-sm, 13px);
  color: var(--dt-muted, #6b7280);
}

.dtx-study-nav-footer-step {
  font-variant-numeric: tabular-nums;
}

.dtx-study-nav-footer-step strong {
  color: var(--dt-text, #111827);
  font-weight: 600;
}

@media (max-width: 900px) {
  .dtx-study-rail {
    display: none;
  }
}

@media (max-width: 640px) {
  .dtx-study-nav-footer {
    padding: var(--dt-space-md, 12px);
  }

  .dtx-study-nav-footer-inner {
    gap: var(--dt-space-sm, 8px);
  }

  .dtx-study-nav-footer-btn {
    font-size: var(--dt-text-xs, 12px);
    padding: var(--dt-space-xs, 6px) var(--dt-space-sm, 8px);
    min-height: 32px;
  }

  .dtx-study-nav-footer-btn-continue {
    margin-left: 0;
    order: 10;
    width: 100%;
  }

  .dtx-study-nav-footer-progress {
    order: 1;
    width: 100%;
    padding-bottom: var(--dt-space-sm, 8px);
    border-bottom: 1px solid var(--dt-border, #e5e7eb);
    margin-bottom: var(--dt-space-sm, 8px);
  }
}

/* ---------- Diagnostic Check (Direction C) ---------- */
.dtx-diagnostic-check {
  display: flex;
  flex-direction: column;
  gap: var(--dt-space-lg, 16px);
}

.dtx-diagnostic-check-compact {
  gap: var(--dt-space-md, 12px);
}

.dtx-check-question {
  margin-bottom: var(--dt-space-md, 12px);
}

.dtx-check-question-text {
  margin: 0;
  font-size: var(--dt-text-lg, 16px);
  font-weight: 500;
  line-height: 1.6;
  color: var(--dt-text, #111827);
}

.dtx-check-options {
  display: flex;
  flex-direction: column;
  gap: var(--dt-space-md, 12px);
}

.dtx-check-option {
  display: flex;
  align-items: flex-start;
  gap: var(--dt-space-md, 12px);
  padding: var(--dt-space-md, 12px);
  border: 1px solid var(--dt-border, #e5e7eb);
  border-radius: var(--dt-radius-sm, 8px);
  background: transparent;
  color: var(--dt-text, #111827);
  font-size: var(--dt-text-sm, 13px);
  font-weight: 400;
  line-height: 1.5;
  text-align: left;
  cursor: pointer;
  transition: all var(--dt-transition, 150ms ease);
}

.dtx-check-option:hover:not(:disabled) {
  border-color: var(--dt-brand, #2563eb);
  background: color-mix(in srgb, var(--dt-brand) 3%, var(--dt-bg));
}

.dtx-check-option[data-selected="true"]:not([data-submitted="true"]) {
  border-color: var(--dt-brand, #2563eb);
  background: color-mix(in srgb, var(--dt-brand) 8%, var(--dt-bg));
}

.dtx-check-option[data-submitted="true"] {
  border-color: var(--dt-brand, #2563eb);
  cursor: default;
}

.dtx-check-option[data-correct="true"] {
  border-color: var(--dt-brand, #2563eb);
  background: color-mix(in srgb, var(--dt-brand) 10%, var(--dt-bg));
}

.dtx-check-option[data-incorrect="true"] {
  border-color: #ef4444;
  background: color-mix(in srgb, #ef4444 8%, var(--dt-bg));
}

.dtx-check-option:focus-visible {
  outline: 2px solid var(--dt-brand, #2563eb);
  outline-offset: 1px;
}

.dtx-check-option:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.dtx-check-option-radio {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  min-width: 20px;
  border: 2px solid var(--dt-border-strong, #d7dbe2);
  border-radius: 50%;
  background: white;
  color: white;
  margin-top: 2px;
  transition: all var(--dt-transition, 150ms ease);
}

.dtx-check-option[data-selected="true"] .dtx-check-option-radio {
  border-color: var(--dt-brand, #2563eb);
  background: var(--dt-brand, #2563eb);
}

.dtx-check-option[data-submitted="true"] .dtx-check-option-radio {
  border-color: var(--dt-brand, #2563eb);
  background: var(--dt-brand, #2563eb);
}

.dtx-check-option[data-incorrect="true"] .dtx-check-option-radio {
  border-color: #ef4444;
  background: #ef4444;
}

.dtx-check-option-label {
  flex: 1;
}

.dtx-check-actions {
  display: flex;
  gap: var(--dt-space-md, 12px);
  padding-top: var(--dt-space-md, 12px);
}

.dtx-check-feedback {
  display: flex;
  gap: var(--dt-space-md, 12px);
  padding: var(--dt-space-md, 12px);
  border-radius: var(--dt-radius-sm, 8px);
  background: color-mix(in srgb, var(--dt-brand) 5%, var(--dt-bg));
}

.dtx-check-feedback[data-correct="false"] {
  background: color-mix(in srgb, #ef4444 5%, var(--dt-bg));
}

.dtx-check-feedback-icon {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  width: 24px;
  height: 24px;
  min-width: 24px;
  margin-top: 1px;
}

.dtx-check-feedback-success {
  color: var(--dt-brand, #2563eb);
}

.dtx-check-feedback-error {
  color: #ef4444;
}

.dtx-check-feedback-content {
  flex: 1;
}

.dtx-check-feedback-message {
  margin: 0 0 var(--dt-space-sm, 8px);
  font-size: var(--dt-text-sm, 13px);
  line-height: 1.5;
  color: var(--dt-text, #111827);
}

.dtx-check-hint-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--dt-space-xs, 4px);
  padding: 0;
  border: none;
  background: transparent;
  color: var(--dt-brand, #2563eb);
  font-size: var(--dt-text-xs, 12px);
  font-weight: 500;
  cursor: pointer;
  transition: color var(--dt-transition, 150ms ease);
}

.dtx-check-hint-btn:hover {
  color: var(--dt-brand-ink, #1d4ed8);
}

.dtx-check-hint {
  display: flex;
  gap: var(--dt-space-md, 12px);
  padding: var(--dt-space-md, 12px);
  border-radius: var(--dt-radius-sm, 8px);
  background: color-mix(in srgb, #f59e0b 5%, var(--dt-bg));
  border-left: 3px solid #f59e0b;
}

.dtx-check-hint-icon {
  color: #f59e0b;
  flex-shrink: 0;
  margin-top: 2px;
}

.dtx-check-hint-text {
  margin: 0;
  font-size: var(--dt-text-sm, 13px);
  line-height: 1.5;
  color: var(--dt-text, #111827);
}

.dtx-check-tutor {
  display: flex;
  justify-content: flex-end;
  padding-top: var(--dt-space-md, 12px);
  border-top: 1px solid var(--dt-border, #e5e7eb);
}

.dtx-check-tutor-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--dt-space-xs, 4px);
  padding: var(--dt-space-sm, 8px) var(--dt-space-md, 12px);
  border: 1px solid var(--dt-border, #e5e7eb);
  border-radius: var(--dt-radius-sm, 8px);
  background: transparent;
  color: var(--dt-text, #111827);
  font-size: var(--dt-text-sm, 13px);
  font-weight: 500;
  cursor: pointer;
  transition: all var(--dt-transition, 150ms ease);
}

.dtx-check-tutor-btn:hover {
  border-color: var(--dt-brand, #2563eb);
  background: color-mix(in srgb, var(--dt-brand) 5%, var(--dt-bg));
}

.dtx-check-tutor-btn:focus-visible {
  outline: 2px solid var(--dt-brand, #2563eb);
  outline-offset: 2px;
}

/* Dark mode */
[data-theme="dark"] .dtx-study-rail {
  background: var(--dt-surface, #161d2b);
  border-right-color: var(--dt-border, #2d3648);
}

[data-theme="dark"] .dtx-study-nav-footer {
  border-top-color: var(--dt-border, #2d3648);
}

[data-theme="dark"] .dtx-check-feedback {
  background: color-mix(in srgb, var(--dt-brand) 15%, var(--dt-surface));
}

[data-theme="dark"] .dtx-check-feedback[data-correct="false"] {
  background: color-mix(in srgb, #ef4444 15%, var(--dt-surface));
}

/* Responsive collapse for rail above 900px */
@media (min-width: 1200px) {
  .dtx-study-rail {
    width: 240px;
  }
}
`
