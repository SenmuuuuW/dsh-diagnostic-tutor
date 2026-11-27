/** v1.2 Interactive Study Styles — focused learning canvas */
export const STUDY_V2_CSS = `
/* ---------- v1.2 Interactive Study ---------- */
.dtx-study.dtx-study-v2 {
  height: 100%;
  min-height: 0;
  padding: 0;
  overflow: hidden;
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
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex: none;
  white-space: nowrap;
  padding: 0 10px;
  font-size: 13px;
  min-width: 32px;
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
  color: var(--dt-muted, #6b7280);
  padding: 0 6px;
  flex-shrink: 0;
}

.dtx-study-v2-header-actions {
  display: flex;
  align-items: center;
  gap: var(--dt-space-2, 8px);
}

.dtx-study-v2-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex: none;
  white-space: nowrap;
  padding: 0 8px;
  font-size: 13px;
  min-width: 32px;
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

/* ---------- Study rail (Direction C) ---------- */
.dtx-study-v2-rail-wrap {
  width: 232px;
  flex-shrink: 0;
  border-right: 1px solid var(--dt-border, #e3e6ea);
  background: var(--dt-surface, #f7f8fa);
  overflow-y: auto;
}
.dtx-study-v2 .dtx-study-rail { padding: 18px 12px; display: flex; flex-direction: column; gap: 14px; }
.dtx-study-rail-header { padding: 0 8px; }
.dtx-study-rail-eyebrow { margin: 0; font-size: 10px; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; color: var(--dt-muted, #6b7280); }
.dtx-study-rail-title { margin: 6px 0 0; font-size: 13px; font-weight: 600; line-height: 1.35; color: var(--dt-text, #1c1f23); }
.dtx-study-rail-count { margin: 4px 0 0; font-size: 11.5px; color: var(--dt-muted, #6b7280); font-variant-numeric: tabular-nums; }
.dtx-study-v2 .dtx-study-rail-nav { margin: 0; padding: 0; list-style: none; display: grid; gap: 2px; }
.dtx-study-rail-step {
  width: 100%; display: flex; align-items: center; gap: 10px;
  min-height: 36px; padding: 6px 8px;
  border: 1px solid transparent; border-radius: 8px;
  background: transparent; color: var(--dt-muted, #6b7280);
  font: inherit; font-size: 12.5px; text-align: left; cursor: pointer;
  transition: background var(--dt-transition, 150ms ease), color var(--dt-transition, 150ms ease);
}
.dtx-study-rail-step:hover:not(:disabled) { background: var(--dt-bg, #fff); color: var(--dt-text, #1c1f23); }
.dtx-study-rail-step:focus-visible { outline: 2px solid var(--dt-focus-ring, var(--dt-brand, #4d6bfe)); outline-offset: -2px; }
.dtx-study-rail-step:disabled { opacity: .45; cursor: not-allowed; }
.dtx-study-rail-step[data-state="current"] { background: var(--dt-bg, #fff); border-color: var(--dt-border, #e3e6ea); color: var(--dt-text, #1c1f23); font-weight: 600; }
.dtx-study-rail-step-number {
  width: 22px; height: 22px; flex: none; display: inline-flex; align-items: center; justify-content: center;
  border: 1px solid var(--dt-border-strong, #c5c9d0); border-radius: 50%;
  background: var(--dt-bg, #fff); font-size: 11px; font-variant-numeric: tabular-nums;
}
.dtx-study-rail-step[data-state="current"] .dtx-study-rail-step-number { border-color: var(--dt-brand, #4d6bfe); background: var(--dt-brand, #4d6bfe); color: var(--dt-on-accent, #fff); }
.dtx-study-rail-step[data-state="visited"] .dtx-study-rail-step-number { border-color: #b7dfc9; background: #f1faf5; color: #1f7a4d; }
.dtx-study-rail-step-label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dtx-study-rail-step-tag { flex: none; font-size: 10.5px; padding: 1px 6px; border-radius: 999px; border: 1px solid var(--dt-border, #e3e6ea); color: var(--dt-muted, #6b7280); }
.dtx-study-rail-step-tag[data-answered] { border-color: #b7dfc9; color: #1f7a4d; }

/* ---------- Study navigation footer (Direction C) ---------- */
.dtx-study-nav-footer {
  flex-shrink: 0;
  border-top: 1px solid var(--dt-border, #e3e6ea);
  background: var(--dt-bg, #fff);
  padding: 12px 24px;
  padding-bottom: max(12px, env(safe-area-inset-bottom));
}
.dtx-study-nav-footer-inner { max-width: 760px; margin: 0 auto; display: flex; align-items: center; gap: 12px; }
.dtx-study-nav-footer-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 40px; padding: 0 14px;
  border: 1px solid var(--dt-border, #e3e6ea); border-radius: var(--dt-radius, 10px);
  background: var(--dt-bg, #fff); color: var(--dt-text, #1c1f23);
  font: inherit; font-size: 13px; font-weight: 550; cursor: pointer;
}
.dtx-study-nav-footer-btn.dtx-primary { border-color: var(--dt-accent, #111827); background: var(--dt-accent, #111827); color: var(--dt-on-accent, #fff); }
.dtx-study-v2-stepbar { display: flex; align-items: center; gap: 10px; margin: 0 0 8px; font-size: 12px; color: var(--dt-muted, #6b7280); }
.dtx-study-v2-stepbar span + span { padding-left: 10px; border-left: 1px solid var(--dt-border, #e3e6ea); }
.dtx-study-v2-header button { font-size: 13px; }
.dtx-study-nav-footer-btn:disabled { opacity: .45; cursor: not-allowed; }
.dtx-study-nav-footer-btn:focus-visible { outline: 2px solid var(--dt-focus-ring, var(--dt-brand, #4d6bfe)); outline-offset: 2px; }
.dtx-study-nav-footer-progress { flex: 1; min-width: 0; display: flex; align-items: center; justify-content: center; gap: 8px; flex-wrap: wrap; font-size: 12px; color: var(--dt-muted, #6b7280); }
.dtx-study-nav-footer-step { font-variant-numeric: tabular-nums; }
.dtx-study-nav-footer-steps {
  display: none; align-items: center; gap: 6px; min-height: 36px; padding: 0 10px;
  border: 1px solid var(--dt-border, #e3e6ea); border-radius: 999px;
  background: var(--dt-surface, #f7f8fa); color: var(--dt-text, #1c1f23);
  font: inherit; font-size: 12px; cursor: pointer;
}
.dtx-study-nav-footer-kind { padding: 2px 8px; border-radius: 999px; background: var(--dt-surface, #f7f8fa); }
.dtx-study-nav-footer-hint { width: 100%; text-align: center; color: var(--dt-warning-ink, #a16207); }

/* ---------- Mobile step sheet ---------- */
.dtx-study-sheet { position: fixed; inset: 0; z-index: 1100; display: flex; align-items: flex-end; }
.dtx-study-sheet-scrim { position: absolute; inset: 0; border: 0; padding: 0; background: rgba(15, 23, 42, .38); cursor: pointer; }
.dtx-study-sheet-panel {
  position: relative; width: 100%; max-height: 72vh; overflow-y: auto;
  background: var(--dt-bg, #fff); border-radius: 16px 16px 0 0;
  box-shadow: 0 -12px 32px rgba(15, 23, 42, .18);
  padding-bottom: env(safe-area-inset-bottom);
  animation: dtx-sheet-in 180ms ease-out;
}
.dtx-study-sheet-grip { width: 38px; height: 4px; border-radius: 4px; background: var(--dt-border-strong, #c5c9d0); margin: 10px auto 0; }
.dtx-study-sheet-close {
  position: absolute; top: 10px; right: 10px; width: 36px; height: 36px;
  display: inline-flex; align-items: center; justify-content: center;
  border: 0; border-radius: 50%; background: var(--dt-surface, #f7f8fa); color: var(--dt-text, #1c1f23); cursor: pointer;
}
@keyframes dtx-sheet-in { from { transform: translateY(24px); opacity: 0; } to { transform: none; opacity: 1; } }

/* ---------- Diagnostic Check (Direction C) ---------- */
.dtx-diagnostic-check { display: grid; gap: 12px; margin-top: 4px; }
.dtx-check-eyebrow { margin: 0; font-size: 10.5px; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; color: var(--dt-brand-ink, #3a55e0); }
.dtx-check-question-text { margin: 0; font-size: 16px; font-weight: 600; line-height: 1.5; color: var(--dt-text, #1c1f23); }
.dtx-check-options { display: grid; gap: 8px; }
.dtx-check-option {
  position: relative; display: flex; align-items: center; gap: 12px;
  min-height: 48px; padding: 10px 14px;
  border: 1px solid var(--dt-border, #e3e6ea); border-radius: 10px;
  background: var(--dt-bg, #fff); color: var(--dt-text, #1c1f23);
  font-size: 14px; line-height: 1.45; cursor: pointer;
  transition: border-color var(--dt-transition, 150ms ease), background var(--dt-transition, 150ms ease);
}
.dtx-check-option input { position: absolute; opacity: 0; width: 1px; height: 1px; margin: 0; }
.dtx-check-option:hover { border-color: var(--dt-brand-line, #9daffd); }
.dtx-check-option:focus-within { outline: 2px solid var(--dt-focus-ring, var(--dt-brand, #4d6bfe)); outline-offset: 2px; }
.dtx-check-option[data-selected] { border-color: var(--dt-brand, #4d6bfe); background: color-mix(in srgb, var(--dt-brand, #4d6bfe) 6%, var(--dt-bg, #fff)); }
.dtx-check-option:has(input:disabled) { cursor: default; }
.dtx-check-option:has(input:disabled):not([data-selected]) { opacity: .7; }
.dtx-check-option-key {
  width: 26px; height: 26px; flex: none; display: inline-flex; align-items: center; justify-content: center;
  border: 1px solid var(--dt-border-strong, #c5c9d0); border-radius: 7px;
  font-size: 12px; font-weight: 600; color: var(--dt-muted, #6b7280);
}
.dtx-check-option[data-selected] .dtx-check-option-key { border-color: var(--dt-brand, #4d6bfe); background: var(--dt-brand, #4d6bfe); color: var(--dt-on-accent, #fff); }
.dtx-check-option-label { flex: 1; min-width: 0; }
.dtx-check-actions { display: flex; justify-content: flex-start; }
.dtx-check-feedback {
  margin: 0; padding: 10px 12px; border-radius: 10px;
  background: color-mix(in srgb, var(--dt-brand, #4d6bfe) 7%, var(--dt-bg, #fff));
  color: var(--dt-text, #1c1f23); font-size: 13px;
}

/* ---------- Responsive ---------- */
@media (max-width: 900px) {
  .dtx-study-v2-rail-wrap { display: none; }
  .dtx-study-nav-footer-steps { display: inline-flex; }
  .dtx-study-nav-footer-step { display: none; }
}
@media (max-width: 640px) {
  .dtx-study-v2-back-label, .dtx-study-v2-icon-label, .dtx-study-v2-eyebrow { display: none; }
  .dtx-study-nav-footer { padding: 10px 12px; padding-bottom: max(10px, env(safe-area-inset-bottom)); }
  .dtx-study-nav-footer-inner { gap: 8px; }
  .dtx-study-nav-footer-btn-prev span { display: none; }
  .dtx-study-nav-footer-btn-prev { width: 44px; padding: 0; }
  .dtx-study-nav-footer-btn { min-height: 44px; }
  .dtx-study-nav-footer-kind { display: none; }
  .dtx-check-question-text { font-size: 15px; }
}
@media (min-width: 1280px) {
  .dtx-study-v2-rail-wrap { width: 256px; }
}
@media (prefers-reduced-motion: reduce) {
  .dtx-study-sheet-panel { animation: none; }
  .dtx-study-rail-step, .dtx-check-option { transition: none; }
}

/* ---------- Dark ---------- */
body[data-ds-dark-theme] .dtx-study-rail-step[data-state="visited"] .dtx-study-rail-step-number,
[data-theme="dark"] .dtx-study-rail-step[data-state="visited"] .dtx-study-rail-step-number { background: transparent; border-color: #2f7a55; color: #6fd3a0; }
body[data-ds-dark-theme] .dtx-study-rail-step-tag[data-answered],
[data-theme="dark"] .dtx-study-rail-step-tag[data-answered] { border-color: #2f7a55; color: #6fd3a0; }
body[data-ds-dark-theme] .dtx-study-sheet-scrim,
[data-theme="dark"] .dtx-study-sheet-scrim { background: rgba(0, 0, 0, .55); }
`
