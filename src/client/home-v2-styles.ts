/** v1.2 Home Page Styles — focused Continue experience and mature design */
export const HOME_V2_CSS = `
/* ---------- v1.2 Home Page ---------- */
.dtx-home-v2 {
  min-height: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--dt-space-6, 24px);
  padding: var(--dt-space-8, 32px) var(--dt-space-6, 24px);
  max-width: 1080px;
  margin: 0 auto;
}

/* Header */
.dtx-home-v2-header {
  padding-bottom: var(--dt-space-4, 16px);
}

.dtx-home-v2-header h1 {
  margin: 0;
  font-size: var(--dt-text-3xl, 28px);
  font-weight: var(--dt-weight-semibold, 600);
  line-height: var(--dt-leading-tight, 1.3);
  letter-spacing: -0.025em;
  color: var(--dt-text, #1c1f23);
}

/* Empty State */
.dtx-home-v2-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: var(--dt-space-16, 64px) var(--dt-space-6, 24px);
  min-height: 480px;
}

.dtx-home-v2-empty-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 96px;
  height: 96px;
  border-radius: var(--dt-radius-xl, 16px);
  background: var(--dt-surface, #f7f8fa);
  color: var(--dt-muted, #6b7280);
  margin-bottom: var(--dt-space-6, 24px);
}

.dtx-home-v2-empty h1 {
  margin: 0 0 var(--dt-space-3, 12px);
  font-size: var(--dt-text-2xl, 22px);
  font-weight: var(--dt-weight-semibold, 600);
  line-height: var(--dt-leading-tight, 1.3);
  color: var(--dt-text, #1c1f23);
}

.dtx-home-v2-empty p {
  margin: 0 0 var(--dt-space-6, 24px);
  font-size: var(--dt-text-md, 14px);
  line-height: var(--dt-leading-relaxed, 1.7);
  color: var(--dt-muted, #6b7280);
  max-width: 42ch;
}

/* Continue Learning Card */
.dtx-home-v2-continue {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--dt-space-6, 24px);
  padding: var(--dt-space-6, 24px);
  border: 1px solid var(--dt-border, #e3e6ea);
  border-radius: var(--dt-radius-lg, 12px);
  background: var(--dt-bg, #ffffff);
  box-shadow: var(--dt-shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.04));
}

.dtx-home-v2-continue[data-current="true"] {
  border-color: var(--dt-brand-line, #9daffd);
  background: var(--dt-brand-soft, #f2f5ff);
}

.dtx-home-v2-continue-content {
  flex: 1;
  min-width: 0;
}

.dtx-home-v2-eyebrow {
  margin: 0 0 var(--dt-space-2, 8px);
  font-size: var(--dt-text-sm, 12px);
  font-weight: var(--dt-weight-medium, 550);
  letter-spacing: 0.02em;
  color: var(--dt-muted, #6b7280);
  text-transform: uppercase;
}

.dtx-home-v2-continue h2 {
  margin: 0 0 var(--dt-space-2, 8px);
  font-size: var(--dt-text-xl, 18px);
  font-weight: var(--dt-weight-semibold, 600);
  line-height: var(--dt-leading-snug, 1.4);
  color: var(--dt-text, #1c1f23);
}

.dtx-home-v2-meta {
  margin: 0;
  font-size: var(--dt-text-sm, 12px);
  color: var(--dt-muted, #6b7280);
}

/* Grid Layout */
.dtx-home-v2-continue + .dtx-home-v2-grid { margin-top: var(--dt-space-6, 24px); }
.dtx-home-v2-grid {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: var(--dt-space-6, 24px);
  align-items: start;
}

@media (max-width: 1024px) {
  .dtx-home-v2-grid {
    grid-template-columns: 1fr;
  }
}

/* Section */
.dtx-home-v2-section {
  display: flex;
  flex-direction: column;
  gap: var(--dt-space-4, 16px);
}

.dtx-home-v2-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--dt-space-3, 12px);
}

.dtx-home-v2-section-head h2 {
  margin: 0;
  font-size: var(--dt-text-lg, 16px);
  font-weight: var(--dt-weight-semibold, 600);
  color: var(--dt-text, #1c1f23);
}

.dtx-home-v2-section-count {
  font-size: var(--dt-text-sm, 12px);
  font-weight: var(--dt-weight-medium, 550);
  color: var(--dt-muted, #6b7280);
}

/* Course Cards */
.dtx-home-v2-courses {
  display: flex;
  flex-direction: column;
  gap: var(--dt-space-2, 8px);
}

.dtx-home-v2-course {
  display: flex;
  align-items: center;
  gap: var(--dt-space-3, 12px);
  padding: var(--dt-space-3, 12px) var(--dt-space-4, 16px);
  border: 1px solid var(--dt-border, #e3e6ea);
  border-radius: var(--dt-radius, 10px);
  background: var(--dt-bg, #ffffff);
  text-align: left;
  width: 100%;
  cursor: pointer;
  transition: all var(--dt-transition, 150ms ease);
}

.dtx-home-v2-course:hover {
  border-color: var(--dt-brand-line, #9daffd);
  background: var(--dt-hover-bg, color-mix(in srgb, var(--dt-brand) 6%, var(--dt-bg)));
  box-shadow: var(--dt-shadow-sm, 0 1px 2px rgba(0, 0, 0, 0.04));
}

.dtx-home-v2-course:focus-visible {
  outline: 2px solid var(--dt-focus-ring, var(--dt-brand));
  outline-offset: 2px;
}

.dtx-home-v2-course[data-current="true"] {
  border-color: var(--dt-brand-line, #9daffd);
  background: var(--dt-brand-soft, #f2f5ff);
}

.dtx-home-v2-course-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--dt-radius, 10px);
  background: var(--dt-surface, #f7f8fa);
  color: var(--dt-muted, #6b7280);
  flex-shrink: 0;
}

.dtx-home-v2-course-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--dt-space-1, 4px);
}

.dtx-home-v2-course-title {
  font-size: var(--dt-text-md, 14px);
  font-weight: var(--dt-weight-semibold, 600);
  color: var(--dt-text, #1c1f23);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dtx-home-v2-course-meta {
  font-size: var(--dt-text-xs, 11px);
  color: var(--dt-muted, #6b7280);
}

.dtx-home-v2-course-badge {
  padding: var(--dt-space-1, 4px) var(--dt-space-2, 8px);
  border-radius: var(--dt-radius-sm, 6px);
  background: var(--dt-brand, #4d6bfe);
  color: var(--dt-on-accent, #ffffff);
  font-size: var(--dt-text-xs, 11px);
  font-weight: var(--dt-weight-medium, 550);
  flex-shrink: 0;
}

.dtx-home-v2-course-arrow {
  flex-shrink: 0;
  color: var(--dt-muted, #6b7280);
}

/* Sidebar */
.dtx-home-v2-sidebar {
  display: flex;
  flex-direction: column;
  gap: var(--dt-space-4, 16px);
  position: sticky;
  top: var(--dt-space-4, 16px);
}

/* Review Card */
.dtx-home-v2-review {
  display: flex;
  align-items: center;
  gap: var(--dt-space-3, 12px);
  padding: var(--dt-space-4, 16px);
  border: 1px solid var(--dt-border, #e3e6ea);
  border-radius: var(--dt-radius, 10px);
  background: var(--dt-bg, #ffffff);
  text-align: left;
  width: 100%;
  cursor: pointer;
  transition: all var(--dt-transition, 150ms ease);
}

.dtx-home-v2-review:hover {
  border-color: var(--dt-brand-line, #9daffd);
  background: var(--dt-hover-bg, color-mix(in srgb, var(--dt-brand) 6%, var(--dt-bg)));
}

.dtx-home-v2-review:focus-visible {
  outline: 2px solid var(--dt-focus-ring, var(--dt-brand));
  outline-offset: 2px;
}

.dtx-home-v2-review-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: var(--dt-radius, 10px);
  background: var(--dt-surface, #f7f8fa);
  color: var(--dt-brand, #4d6bfe);
  flex-shrink: 0;
}

.dtx-home-v2-review-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--dt-space-1, 4px);
}

.dtx-home-v2-review-title {
  font-size: var(--dt-text-sm, 12px);
  font-weight: var(--dt-weight-medium, 550);
  color: var(--dt-muted, #6b7280);
}

.dtx-home-v2-review-count {
  font-size: var(--dt-text-lg, 16px);
  font-weight: var(--dt-weight-semibold, 600);
  color: var(--dt-text, #1c1f23);
}

/* Progress Card */
.dtx-home-v2-progress {
  padding: var(--dt-space-4, 16px);
  border: 1px solid var(--dt-border, #e3e6ea);
  border-radius: var(--dt-radius, 10px);
  background: var(--dt-bg, #ffffff);
}

.dtx-home-v2-progress-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--dt-space-2, 8px);
  margin-bottom: var(--dt-space-3, 12px);
}

.dtx-home-v2-progress-label {
  font-size: var(--dt-text-sm, 12px);
  font-weight: var(--dt-weight-medium, 550);
  color: var(--dt-muted, #6b7280);
}

.dtx-home-v2-progress-fraction {
  font-size: var(--dt-text-sm, 12px);
  font-weight: var(--dt-weight-semibold, 600);
  color: var(--dt-text, #1c1f23);
  font-variant-numeric: tabular-nums;
}

.dtx-home-v2-progress-bar {
  height: 6px;
  border-radius: var(--dt-radius-full, 9999px);
  background: var(--dt-surface, #f7f8fa);
  overflow: hidden;
}

.dtx-home-v2-progress-fill {
  height: 100%;
  border-radius: var(--dt-radius-full, 9999px);
  background: var(--dt-brand, #4d6bfe);
  transition: width var(--dt-transition-slow, 250ms ease);
}

/* Responsive */
@media (max-width: 640px) {
  .dtx-home-v2 {
    padding: var(--dt-space-4, 16px);
    gap: var(--dt-space-4, 16px);
  }

  .dtx-home-v2-continue {
    flex-direction: column;
    align-items: stretch;
  }

  .dtx-home-v2-continue .dtx-primary {
    width: 100%;
  }

  .dtx-home-v2-sidebar {
    position: static;
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .dtx-home-v2-course,
  .dtx-home-v2-review,
  .dtx-home-v2-progress-fill {
    transition: none !important;
  }
}
`
