/** v1.2 Interactive Study Styles — focused learning canvas */
export const STUDY_V2_CSS = `
/* ---------- v1.2 Interactive Study ---------- */
.dtx-study-v2 {
  height: 100vh;
  display: flex;
  flex-direction: column;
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
`
