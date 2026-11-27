/** v1.2 Course Workspace Styles — clear route structure and module navigation */
export const COURSE_V2_CSS = `
/* ---------- v1.2 Course Workspace ---------- */
.dtx-course-v2 {
  min-height: 100%;
  display: flex;
  flex-direction: column;
}

.dtx-course-v2-content {
  max-width: 880px;
  margin: 0 auto;
  padding: var(--dt-space-8, 32px) var(--dt-space-6, 24px);
  width: 100%;
}

/* Header */
.dtx-course-v2-header {
  padding-bottom: var(--dt-space-6, 24px);
  border-bottom: 1px solid var(--dt-border, #e3e6ea);
  margin-bottom: var(--dt-space-8, 32px);
}

.dtx-course-v2-eyebrow {
  margin: 0 0 var(--dt-space-2, 8px);
  font-size: var(--dt-text-sm, 12px);
  font-weight: var(--dt-weight-medium, 550);
  letter-spacing: 0.02em;
  color: var(--dt-brand, #4d6bfe);
  text-transform: uppercase;
}

.dtx-course-v2-header h1 {
  margin: 0 0 var(--dt-space-3, 12px);
  font-size: var(--dt-text-3xl, 28px);
  font-weight: var(--dt-weight-semibold, 600);
  line-height: var(--dt-leading-tight, 1.3);
  letter-spacing: -0.025em;
  color: var(--dt-text, #1c1f23);
}

.dtx-course-v2-purpose {
  margin: 0;
  font-size: var(--dt-text-md, 14px);
  line-height: var(--dt-leading-relaxed, 1.7);
  color: var(--dt-muted, #6b7280);
  max-width: 65ch;
}

/* Progress */
.dtx-course-v2-progress {
  display: flex;
  flex-direction: column;
  gap: var(--dt-space-2, 8px);
  padding: var(--dt-space-4, 16px);
  border: 1px solid var(--dt-border, #e3e6ea);
  border-radius: var(--dt-radius-lg, 12px);
  background: var(--dt-surface, #f7f8fa);
  margin-bottom: var(--dt-space-8, 32px);
}

.dtx-course-v2-progress-text {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.dtx-course-v2-progress-label {
  font-size: var(--dt-text-sm, 12px);
  font-weight: var(--dt-weight-medium, 550);
  color: var(--dt-muted, #6b7280);
}

.dtx-course-v2-progress-fraction {
  font-size: var(--dt-text-lg, 16px);
  font-weight: var(--dt-weight-semibold, 600);
  color: var(--dt-text, #1c1f23);
  font-variant-numeric: tabular-nums;
}

.dtx-course-v2-progress-bar {
  height: 8px;
  border-radius: var(--dt-radius-full, 9999px);
  background: var(--dt-bg, #ffffff);
  overflow: hidden;
}

.dtx-course-v2-progress-fill {
  height: 100%;
  border-radius: var(--dt-radius-full, 9999px);
  background: var(--dt-brand, #4d6bfe);
  transition: width var(--dt-transition-slow, 250ms ease);
}

/* Route Header */
.dtx-course-v2-route-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--dt-space-4, 16px);
  margin-bottom: var(--dt-space-6, 24px);
}

.dtx-course-v2-route-head h2 {
  margin: 0 0 var(--dt-space-1, 4px);
  font-size: var(--dt-text-xl, 18px);
  font-weight: var(--dt-weight-semibold, 600);
  color: var(--dt-text, #1c1f23);
}

.dtx-course-v2-route-meta {
  margin: 0;
  font-size: var(--dt-text-sm, 12px);
  color: var(--dt-muted, #6b7280);
}

/* Modules */
.dtx-course-v2-modules {
  display: flex;
  flex-direction: column;
  gap: var(--dt-space-3, 12px);
}

.dtx-course-v2-module {
  border: 1px solid var(--dt-border, #e3e6ea);
  border-radius: var(--dt-radius-lg, 12px);
  background: var(--dt-bg, #ffffff);
  overflow: hidden;
}

.dtx-course-v2-module[data-current="true"] {
  border-color: var(--dt-brand-line, #9daffd);
  background: var(--dt-brand-soft, #f2f5ff);
}

.dtx-course-v2-module-toggle {
  width: 100%;
  display: flex;
  align-items: center;
  gap: var(--dt-space-4, 16px);
  padding: var(--dt-space-4, 16px) var(--dt-space-5, 20px);
  text-align: left;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: background var(--dt-transition, 150ms ease);
}

.dtx-course-v2-module-toggle:hover {
  background: var(--dt-hover-bg, color-mix(in srgb, var(--dt-brand) 4%, var(--dt-bg)));
}

.dtx-course-v2-module-toggle:focus-visible {
  outline: 2px solid var(--dt-focus-ring, var(--dt-brand));
  outline-offset: -2px;
}

.dtx-course-v2-module-num {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: var(--dt-radius, 10px);
  background: var(--dt-surface, #f7f8fa);
  color: var(--dt-text, #1c1f23);
  font-size: var(--dt-text-xl, 18px);
  font-weight: var(--dt-weight-semibold, 600);
  flex-shrink: 0;
}

.dtx-course-v2-module[data-current="true"] .dtx-course-v2-module-num {
  background: var(--dt-brand, #4d6bfe);
  color: var(--dt-on-accent, #ffffff);
}

.dtx-course-v2-module-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--dt-space-1, 4px);
}

.dtx-course-v2-module-title {
  margin: 0;
  font-size: var(--dt-text-lg, 16px);
  font-weight: var(--dt-weight-semibold, 600);
  line-height: var(--dt-leading-snug, 1.4);
  color: var(--dt-text, #1c1f23);
}

.dtx-course-v2-module-desc {
  margin: 0;
  font-size: var(--dt-text-sm, 12px);
  line-height: var(--dt-leading-normal, 1.5);
  color: var(--dt-muted, #6b7280);
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.dtx-course-v2-module-meta {
  font-size: var(--dt-text-xs, 11px);
  color: var(--dt-muted, #6b7280);
  white-space: nowrap;
  flex-shrink: 0;
}

.dtx-course-v2-module-chevron {
  flex-shrink: 0;
  color: var(--dt-muted, #6b7280);
  transition: transform var(--dt-transition, 150ms ease);
}

.dtx-course-v2-module[data-open="true"] .dtx-course-v2-module-chevron {
  transform: rotate(90deg);
}

/* Lessons */
.dtx-course-v2-lessons {
  display: flex;
  flex-direction: column;
  gap: var(--dt-space-1, 4px);
  padding: 0 var(--dt-space-5, 20px) var(--dt-space-4, 16px);
  border-top: 1px solid var(--dt-border, #e3e6ea);
}

.dtx-course-v2-lesson {
  display: flex;
  align-items: flex-start;
  gap: var(--dt-space-3, 12px);
  padding: var(--dt-space-3, 12px);
  border: 1px solid transparent;
  border-radius: var(--dt-radius, 10px);
  background: transparent;
  text-align: left;
  width: 100%;
  cursor: pointer;
  transition: all var(--dt-transition, 150ms ease);
}

.dtx-course-v2-lesson:hover {
  background: var(--dt-hover-bg, color-mix(in srgb, var(--dt-brand) 4%, var(--dt-bg)));
  border-color: var(--dt-border, #e3e6ea);
}

.dtx-course-v2-lesson:focus-visible {
  outline: 2px solid var(--dt-focus-ring, var(--dt-brand));
  outline-offset: 2px;
}

.dtx-course-v2-lesson[data-status="current"] {
  background: var(--dt-bg, #ffffff);
  border-color: var(--dt-brand-line, #9daffd);
}

.dtx-course-v2-lesson[data-status="completed"] {
  opacity: 0.7;
}

.dtx-course-v2-lesson-state {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: var(--dt-radius-sm, 6px);
  background: var(--dt-surface, #f7f8fa);
  border: 1.5px solid var(--dt-border-strong, #c5c9d0);
  box-sizing: border-box;
  flex-shrink: 0;
  margin-top: 2px;
}
.dtx-course-v2-lesson[data-status="current"] .dtx-course-v2-lesson-state { border-color: var(--dt-brand, #4d6bfe); }

.dtx-course-v2-lesson[data-status="completed"] .dtx-course-v2-lesson-state {
  border-color: var(--dt-brand, #4d6bfe);
  background: var(--dt-brand, #4d6bfe);
  color: var(--dt-on-accent, #ffffff);
}

.dtx-course-v2-lesson-dot {
  width: 8px;
  height: 8px;
  border-radius: var(--dt-radius-full, 9999px);
  background: var(--dt-brand, #4d6bfe);
}

.dtx-course-v2-lesson-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--dt-space-1, 4px);
}

.dtx-course-v2-lesson-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--dt-space-2, 8px);
}

.dtx-course-v2-lesson-code {
  font-size: var(--dt-text-xs, 11px);
  font-weight: var(--dt-weight-semibold, 600);
  font-variant-numeric: tabular-nums;
  color: var(--dt-muted, #6b7280);
}

.dtx-course-v2-lesson-duration {
  font-size: var(--dt-text-xs, 11px);
  color: var(--dt-muted, #6b7280);
  font-variant-numeric: tabular-nums;
}

.dtx-course-v2-lesson-title {
  margin: 0;
  font-size: var(--dt-text-md, 14px);
  font-weight: var(--dt-weight-semibold, 600);
  line-height: var(--dt-leading-snug, 1.4);
  color: var(--dt-text, #1c1f23);
}

.dtx-course-v2-lesson-topics {
  margin: 0;
  font-size: var(--dt-text-xs, 11px);
  line-height: var(--dt-leading-normal, 1.5);
  color: var(--dt-muted, #6b7280);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Responsive */
@media (max-width: 640px) {
  .dtx-course-v2-content {
    padding: var(--dt-space-4, 16px);
  }

  .dtx-course-v2-route-head {
    flex-direction: column;
    align-items: stretch;
  }

  .dtx-course-v2-route-head .dtx-secondary {
    width: 100%;
  }

  .dtx-course-v2-module-toggle {
    padding: var(--dt-space-3, 12px);
  }

  .dtx-course-v2-module-num {
    width: 40px;
    height: 40px;
    font-size: var(--dt-text-lg, 16px);
  }

  .dtx-course-v2-module-meta {
    display: none;
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .dtx-course-v2-module-toggle,
  .dtx-course-v2-lesson,
  .dtx-course-v2-module-chevron,
  .dtx-course-v2-progress-fill {
    transition: none !important;
  }
}

/* Course sub-tabs (Direction C segmented navigation) */
.dtx-course-v2-tabs { display: flex; gap: 4px; margin: 0 0 16px; padding: 4px; border: 1px solid var(--dt-border, #e3e6ea); border-radius: 12px; background: var(--dt-surface, #f7f8fa); width: fit-content; max-width: 100%; overflow-x: auto; }
.dtx-course-v2-tab { flex: none; min-height: 36px; padding: 0 14px; border: 1px solid transparent; border-radius: 9px; background: transparent; color: var(--dt-muted, #6b7280); font: inherit; font-size: 13px; font-weight: 550; white-space: nowrap; cursor: pointer; }
.dtx-course-v2-tab:hover { color: var(--dt-text, #1c1f23); }
.dtx-course-v2-tab:focus-visible { outline: 2px solid var(--dt-brand, #4d6bfe); outline-offset: 1px; }
.dtx-course-v2-tab-active { background: var(--dt-bg, #fff); border-color: var(--dt-border, #e3e6ea); color: var(--dt-text, #1c1f23); box-shadow: 0 1px 2px rgba(17, 24, 39, .05); }
@media (max-width: 640px) {
  .dtx-course-v2-tabs { width: 100%; overflow: visible; }
  .dtx-course-v2-tab { flex: 1 1 0; min-width: 0; padding: 4px 6px; font-size: 12px; min-height: 44px; white-space: normal; line-height: 1.25; }
}
`
