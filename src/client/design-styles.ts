/** Design-system CSS for the Learning map / route / knowledge / lesson surfaces. */
export const DESIGN_CSS = `
/* ---------- shell ---------- */
.dtx-map { display:flex; flex-direction:column; height:100%; min-height:0; background:var(--dt-sunken,#f5f6f8); color:var(--dt-text,#1c1f23); font-size:13px; line-height:1.55; text-align:left; }
.dtx-map * { box-sizing:border-box; }
.dtx-map button { font:inherit; cursor:pointer; }
.dtx-map button:disabled { cursor:default; opacity:.5; }
.dtx-map :focus-visible { outline:2px solid var(--dt-brand,#4d6bfe); outline-offset:2px; }
.dtx-topbar { flex:none; height:64px; display:flex; align-items:center; gap:14px; padding:0 30px; background:var(--dt-bg,#fff); border-bottom:1px solid var(--dt-border,#e8eaee); }
.dtx-topbar-title { display:flex; align-items:center; gap:14px; min-width:0; }
.dtx-topbar-page { font-size:17px; font-weight:700; letter-spacing:-.01em; white-space:nowrap; }
.dtx-topbar-divider { width:1px; height:22px; background:var(--dt-border-strong,#d7dbe2); }
.dtx-topbar-project { font-size:16px; color:var(--dt-text,#1c1f23); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.dtx-topbar-actions { margin-left:auto; display:flex; align-items:center; gap:12px; }
.dtx-back { display:inline-flex; align-items:center; gap:7px; height:36px; padding:0 14px; border:1px solid var(--dt-border,#dfe3ea); border-radius:10px; background:var(--dt-bg,#fff); color:var(--dt-text,#1c1f23); font-size:13px !important; }
.dtx-back:hover { background:var(--dt-surface,#f7f8fa); }
.dtx-tabs { flex:none; display:flex; gap:28px; padding:0 30px; background:var(--dt-bg,#fff); border-bottom:1px solid var(--dt-border,#e8eaee); }
.dtx-tabbtn { position:relative; height:52px; display:inline-flex; align-items:center; padding:0; border:0; background:transparent; color:var(--dt-muted,#6b7280); font-size:13.5px; font-weight:500; }
.dtx-tabbtn[aria-current] { color:var(--dt-brand-ink,#3155f5); font-weight:600; }
.dtx-tabbtn[aria-current]::after { content:''; position:absolute; left:0; right:0; bottom:0; height:3px; border-radius:3px 3px 0 0; background:var(--dt-brand,#4d6bfe); }
.dtx-scroll { flex:1; min-height:0; overflow:auto; overscroll-behavior:contain; }
.dtx-content { width:100%; max-width:1280px; margin:0 auto; padding:20px 28px 44px; }
.dtx-muted { color:var(--dt-muted,#6b7280); }
.dtx-small { font-size:12px; }
.dtx-eyebrow { margin:0; font-size:12px; font-weight:600; letter-spacing:.02em; color:var(--dt-muted,#6b7280); }
.dtx-card { background:var(--dt-bg,#fff); border:1px solid var(--dt-border,#e8eaee); border-radius:14px; }
.dtx-iconbtn { display:inline-flex; align-items:center; justify-content:center; width:34px; height:34px; padding:0; border:0; border-radius:8px; background:transparent; color:var(--dt-muted,#6b7280); }
.dtx-iconbtn:hover { background:var(--dt-surface,#f3f4f6); color:var(--dt-text,#1c1f23); }
.dtx-primary { display:inline-flex; align-items:center; justify-content:center; gap:8px; min-height:44px; padding:0 20px; border:1px solid var(--dt-accent,#111827); border-radius:10px; background:var(--dt-accent,#111827); color:var(--dt-on-accent,#fff); font-size:13.5px !important; font-weight:600; }
.dtx-primary:hover:not(:disabled) { filter:brightness(.94); }
.dtx-secondary { display:inline-flex; align-items:center; justify-content:center; gap:8px; min-height:42px; padding:0 18px; border:1px solid var(--dt-border,#dfe3ea); border-radius:10px; background:var(--dt-bg,#fff); color:var(--dt-text,#1c1f23); font-size:13px !important; }
.dtx-secondary:hover:not(:disabled) { background:var(--dt-surface,#f7f8fa); }
.dtx-link { display:inline-flex; align-items:center; gap:5px; padding:0; border:0; background:transparent; color:var(--dt-brand-ink,#3155f5); font-size:12.5px !important; font-weight:500; }
.dtx-link:hover { text-decoration:underline; }
.dtx-pill { display:inline-flex; align-items:center; gap:5px; height:26px; padding:0 10px; border-radius:999px; border:1px solid transparent; font-size:12px; font-weight:600; white-space:nowrap; }
.dtx-pill[data-tone=green] { color:#15803d; background:#ecfdf3; border-color:#bbf7d0; }
.dtx-pill[data-tone=blue] { color:#3155f5; background:#eef2ff; border-color:#c7d2fe; }
.dtx-pill[data-tone=gray] { color:#4b5563; background:#f3f4f6; border-color:#e5e7eb; }
.dtx-pill[data-tone=amber] { color:#a16207; background:#fffbeb; border-color:#fde68a; }
.dtx-pill[data-tone=red] { color:#b91c1c; background:#fef2f2; border-color:#fecaca; }
.dtx-empty-page { min-height:calc(100vh - 190px); display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:40px 20px; }
.dtx-empty-icon { display:flex; align-items:center; justify-content:center; width:92px; height:92px; border-radius:20px; background:var(--dt-surface,#f1f2f4); color:#6b7280; margin-bottom:22px; }
.dtx-empty-title { margin:0 0 8px; font-size:24px; letter-spacing:-.02em; }
.dtx-empty-body { margin:0 0 22px; color:var(--dt-muted,#6b7280); font-size:13.5px; }

/* ---------- library ---------- */
.dtx-hero { padding:22px 24px; }
.dtx-hero h1 { margin:6px 0 8px; font-size:26px; letter-spacing:-.025em; line-height:1.25; }
.dtx-hero p { margin:0; color:var(--dt-muted,#6b7280); font-size:13.5px; }
.dtx-hero-row { display:flex; align-items:stretch; gap:16px; margin-top:18px; }
.dtx-hero-prompt { flex:1; min-width:0; display:flex; align-items:center; gap:16px; padding:18px 20px; border-radius:12px; background:var(--dt-surface,#f7f8fa); border:1px solid var(--dt-border,#eceef2); color:var(--dt-muted,#6b7280); }
.dtx-hero-prompt .dtx-hero-prompt-icon { display:flex; align-items:center; justify-content:center; width:38px; height:38px; border-radius:50%; border:1px solid #cfd4dd; color:#4b5563; flex:none; }
.dtx-hero-prompt-title { display:block; color:var(--dt-text,#1c1f23); font-size:13.5px; font-weight:600; }
.dtx-hero-prompt-sub { display:block; font-size:12.5px; margin-top:2px; }
.dtx-section-head { display:flex; align-items:center; justify-content:space-between; gap:16px; margin:22px 0 12px; }
.dtx-section-head h2 { margin:0; font-size:17px; letter-spacing:-.01em; }
.dtx-project-list { display:flex; flex-direction:column; gap:10px; }
.dtx-project-row { display:flex; align-items:center; gap:14px; padding:13px 16px; background:var(--dt-bg,#fff); border:1px solid var(--dt-border,#e8eaee); border-radius:12px; text-align:left; color:inherit; }
.dtx-project-row:hover { border-color:#cfd6e2; box-shadow:0 2px 10px rgba(15,23,42,.04); }
.dtx-project-icon { display:flex; align-items:center; justify-content:center; width:48px; height:48px; border-radius:11px; flex:none; }
.dtx-project-icon[data-kind=graph] { background:#e9f9f0; color:#15803d; }
.dtx-project-icon[data-kind=planet] { background:#eef2ff; color:#3155f5; }
.dtx-project-icon[data-kind=book] { background:#f3f4f6; color:#4b5563; }
.dtx-project-main { min-width:0; display:flex; flex-direction:column; gap:3px; }
.dtx-project-title { font-size:16px; font-weight:700; letter-spacing:-.01em; color:var(--dt-text,#1c1f23); }
.dtx-project-meta { font-size:12.5px; color:var(--dt-muted,#6b7280); }
.dtx-project-status { margin-left:auto; }
.dtx-project-action { margin-left:6px; display:inline-flex; align-items:center; justify-content:center; gap:6px; height:36px; padding:0 14px; border:1px solid #c7d2fe; border-radius:9px; background:#eef2ff; color:#3155f5; font-size:12.5px !important; font-weight:600; flex:none; }
.dtx-project-action:hover { background:#e0e7ff; }

/* ---------- stage bar ---------- */
.dtx-stagebar { display:flex; align-items:center; gap:8px; padding:11px 14px; min-width:0; overflow-x:auto; scrollbar-width:none; background:var(--dt-bg,#fff); border:1px solid var(--dt-border,#e8eaee); border-radius:12px; }
.dtx-stagebar::-webkit-scrollbar { display:none; }
.dtx-stage { display:flex; align-items:center; gap:10px; min-width:0; }
.dtx-stage-num { display:inline-flex; align-items:center; justify-content:center; width:30px; height:30px; border-radius:50%; flex:none; border:1px solid #d3d8e0; background:#f3f4f6; color:#6b7280; font-size:12.5px; font-weight:700; }
.dtx-stage-label { font-size:13.5px; font-weight:500; color:#9aa1ac; white-space:nowrap; }
.dtx-stage[data-state=done] .dtx-stage-num { background:#22a06b; border-color:#22a06b; color:#fff; }
.dtx-stage[data-state=done] .dtx-stage-label { color:var(--dt-text,#1c1f23); font-weight:600; }
.dtx-stage[data-state=done] .dtx-stage-check { color:#22a06b; }
.dtx-stage[data-state=current] .dtx-stage-num { background:var(--dt-brand,#4d6bfe); border-color:var(--dt-brand,#4d6bfe); color:#fff; box-shadow:0 0 0 4px rgba(77,107,254,.12); }
.dtx-stage[data-state=current] .dtx-stage-label { color:var(--dt-brand-ink,#3155f5); font-weight:600; }
.dtx-stage-line { flex:1 1 40px; min-width:24px; height:1px; background:#d8dce3; }
.dtx-stagebar .dtx-stage-line:last-child { display:none; }

/* ---------- route layout ---------- */
.dtx-route { display:flex; align-items:flex-start; gap:22px; }
.dtx-main { flex:1; min-width:0; display:flex; flex-direction:column; gap:16px; }
.dtx-rail { flex:0 0 330px; width:330px; position:sticky; top:18px; display:flex; flex-direction:column; gap:16px; }
.dtx-notice { padding:10px 14px; border-radius:10px; font-size:12.5px; background:#eef2ff; border:1px solid #c7d2fe; color:#3155f5; }
.dtx-alert { padding:10px 14px; border-radius:10px; font-size:12.5px; background:#fef2f2; border:1px solid #fecaca; color:#b91c1c; display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
.dtx-alert .dtx-link { color:#b91c1c; }
.dtx-status { padding:8px 12px; border-radius:10px; font-size:12px; background:var(--dt-surface,#f7f8fa); color:var(--dt-muted,#6b7280); }

/* ---------- next step / special states ---------- */
.dtx-next { padding:18px 20px; border-radius:12px; border:1px solid var(--dt-brand-line,#dbe3f4); background:color-mix(in srgb, var(--dt-brand,#4d6bfe) 7%, var(--dt-bg,#fff)); display:flex; align-items:center; gap:18px; }
.dtx-next-copy { flex:1; min-width:0; }
.dtx-next-eyebrow { margin:0 0 6px; color:var(--dt-brand-ink,#3155f5); font-size:12.5px; font-weight:600; }
.dtx-next h2 { margin:0 0 5px; font-size:21px; line-height:1.3; letter-spacing:-.02em; color:var(--dt-text,#1c1f23); }
.dtx-next-body { margin:0; color:var(--dt-muted,#6b7280); font-size:13.5px; }
.dtx-next-note { margin:7px 0 0; color:var(--dt-muted,#6b7280); font-size:12px; }
.dtx-next-actions { flex:none; display:flex; flex-direction:column; align-items:stretch; gap:8px; min-width:172px; }
.dtx-next-actions .dtx-primary { min-height:46px; }
.dtx-next-actions .dtx-secondary { min-height:40px; }
.dtx-next-link { align-self:center; margin-top:2px; }
.dtx-next[data-kind=waiting] { border-color:#dbe3f4; background:#f7f9fc; }
.dtx-wait-box { margin-top:16px; display:flex; align-items:center; gap:14px; padding:16px 18px; border:1px solid #dfe6f3; border-radius:12px; background:var(--dt-bg,#fff); }
.dtx-spinner { width:28px; height:28px; flex:none; border-radius:50%; border:3px solid #dbe4f7; border-top-color:var(--dt-brand,#4d6bfe); animation:dtx-spin 1s linear infinite; }
@keyframes dtx-spin { to { transform:rotate(360deg); } }
.dtx-wait-title { font-size:13.5px; font-weight:600; }
.dtx-wait-sub { font-size:12px; color:var(--dt-muted,#6b7280); margin-top:2px; }
.dtx-next[data-kind=error] { background:#fff; border-color:#fecaca; }
.dtx-error-box { margin-top:16px; padding:16px 18px; border-radius:12px; border:1px solid #fecaca; background:#fff1f2; }
.dtx-error-title { display:flex; align-items:center; gap:8px; color:#b91c1c; font-size:13.5px; font-weight:700; }
.dtx-error-body { color:#b91c1c; font-size:12.5px; margin-top:4px; }
.dtx-next[data-kind=version] { background:#fff; border-color:#fde68a; }
.dtx-version-box { margin-top:16px; padding:14px 16px; border-radius:12px; border:1px solid #fde68a; background:#fffbeb; }
.dtx-version-title { color:#a16207; font-size:13px; font-weight:700; display:flex; gap:8px; align-items:center; }
.dtx-version-body { color:#92400e; font-size:12px; margin-top:4px; }
.dtx-next[data-kind=complete] { background:#f3fbf6; border-color:#bbf7d0; }
.dtx-complete-icon { display:flex; align-items:center; justify-content:center; width:52px; height:52px; border-radius:50%; background:#22a06b; color:#fff; flex:none; }
.dtx-proposal { display:flex; align-items:center; gap:16px; padding:18px 20px; border-radius:12px; border:1px solid var(--dt-brand-line,#dbe3f4); background:color-mix(in srgb, var(--dt-brand,#4d6bfe) 7%, var(--dt-bg,#fff)); }
.dtx-proposal-icon { display:flex; align-items:center; justify-content:center; width:48px; height:48px; border-radius:12px; background:#e5eaff; color:#3155f5; flex:none; }
.dtx-proposal-copy { flex:1; min-width:0; }
.dtx-proposal-copy h2 { margin:0 0 4px; font-size:18px; letter-spacing:-.015em; }
.dtx-proposal-copy p { margin:0; color:var(--dt-muted,#6b7280); font-size:12.5px; }
.dtx-proposal-stats { display:flex; align-items:center; gap:18px; padding:0 20px; border-left:1px solid #dbe3f4; flex:none; }
.dtx-stat-label { font-size:11.5px; color:var(--dt-muted,#6b7280); }
.dtx-stat-value { font-size:13px; font-weight:600; color:var(--dt-text,#1c1f23); }
.dtx-proposal-actions { flex:none; display:flex; flex-direction:column; gap:6px; align-items:stretch; }
.dtx-proposal-actions .dtx-primary { min-height:42px; }
.dtx-proposal-actions .dtx-link { align-self:center; }

/* ---------- goal form ---------- */
.dtx-form-card { padding:20px 22px; }
.dtx-form-head { display:flex; align-items:flex-start; justify-content:space-between; gap:18px; }
.dtx-form-head h2 { margin:0 0 5px; font-size:22px; letter-spacing:-.025em; }
.dtx-form-head p { margin:0; color:var(--dt-muted,#6b7280); font-size:13px; }
.dtx-form { display:flex; flex-direction:column; gap:16px; margin-top:20px; }
.dtx-field label { display:block; font-size:13px; font-weight:700; margin-bottom:8px; }
.dtx-input { display:block; width:100%; min-height:46px; padding:11px 14px; border:1px solid #dfe3ea; border-radius:10px; background:var(--dt-bg,#fff); color:var(--dt-text,#1c1f23); font:inherit; font-size:13.5px; }
textarea.dtx-input { resize:vertical; min-height:78px; line-height:1.6; }
.dtx-input:focus { outline:none; border-color:var(--dt-brand,#4d6bfe); box-shadow:0 0 0 3px rgba(77,107,254,.12); }
.dtx-input:disabled { background:var(--dt-surface,#f5f6f8); opacity:.75; }
.dtx-counter { margin-top:6px; text-align:right; color:var(--dt-muted,#6b7280); font-size:11.5px; }
.dtx-field-help { margin-top:6px; color:var(--dt-muted,#6b7280); font-size:12px; }
.dtx-more { border-top:1px solid var(--dt-border,#eceef2); padding-top:16px; }
.dtx-more summary { cursor:pointer; color:var(--dt-muted,#6b7280); font-size:12.5px; font-weight:600; }
.dtx-form-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; }
.dtx-more-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; margin-top:14px; }
.dtx-dirty { padding:12px 14px; border-radius:10px; border:1px solid #fde68a; background:#fffbeb; color:#92400e; font-size:12.5px; }

/* ---------- diagnosis info ---------- */
.dtx-info-card { padding:22px 24px; }
.dtx-info-card h3 { margin:0 0 16px; font-size:17px; letter-spacing:-.01em; }
.dtx-how-steps { display:flex; flex-direction:column; gap:0; }
.dtx-how-step { display:flex; gap:14px; padding:12px 0; position:relative; }
.dtx-how-step + .dtx-how-step { border-top:1px dashed #e5e8ee; }
.dtx-how-num { display:flex; align-items:center; justify-content:center; width:26px; height:26px; border-radius:50%; background:#eef2ff; color:#3155f5; font-size:12px; font-weight:700; flex:none; }
.dtx-how-title { font-size:13.5px; font-weight:700; }
.dtx-how-body { color:var(--dt-muted,#6b7280); font-size:12.5px; margin-top:2px; }
.dtx-hint-box { display:flex; gap:12px; align-items:flex-start; margin-top:18px; padding:14px 16px; border-radius:12px; background:color-mix(in srgb, var(--dt-brand,#4d6bfe) 7%, var(--dt-bg,#fff)); border:1px solid var(--dt-brand-line,#dbe3f4); }
.dtx-hint-box .dtx-hint-icon { color:#3155f5; flex:none; margin-top:1px; }
.dtx-hint-title { font-size:12.5px; font-weight:700; }
.dtx-hint-body { color:var(--dt-muted,#6b7280); font-size:12px; margin-top:2px; }

/* ---------- route modules ---------- */
.dtx-route-card { padding:18px 20px; }
.dtx-route-head { display:flex; align-items:flex-start; justify-content:space-between; gap:16px; margin-bottom:6px; }
.dtx-route-head h3 { margin:0; font-size:18px; letter-spacing:-.015em; }
.dtx-route-meta { color:var(--dt-muted,#6b7280); font-size:12px; display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
.dtx-route-note { margin:0 0 14px; color:var(--dt-muted,#6b7280); font-size:12px; }
.dtx-module-toggle { display:grid; grid-template-columns:auto minmax(0,1fr) auto auto; column-gap:12px; align-items:start; width:100%; padding:0; border:0; background:transparent; color:inherit; text-align:left; }
.dtx-module-toggle:hover .dtx-module-title { color:var(--dt-brand-ink,#3155f5); }
.dtx-module-main { min-width:0; display:flex; flex-direction:column; }
.dtx-module-chevron { display:inline-flex; align-items:center; color:var(--dt-muted,#6b7280); margin-top:3px; transition:transform .15s ease; }
.dtx-module[data-open=true] .dtx-module-chevron { transform:rotate(90deg); }
.dtx-module[data-current=true] { border-color:var(--dt-brand-line,#c7d2fe); background:#f7f9ff; }
.dtx-module[data-current=true] .dtx-module-num { background:var(--dt-brand,#4d6bfe); color:#fff; }
.dtx-module-desc { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
.dtx-route-meta .dtx-link { margin-left:2px; font-size:12px !important; }
.dtx-modules { display:flex; flex-direction:column; gap:10px; }
.dtx-module { padding:11px 13px 13px; border-radius:11px; background:var(--dt-surface,#f6f7f9); border:1px solid var(--dt-border,#eceef2); }
.dtx-module-head { display:grid; grid-template-columns:auto minmax(0,1fr) auto; column-gap:12px; align-items:start; }
.dtx-module-num { display:flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:50%; flex:none; background:#dfe6ff; color:#3155f5; font-size:12.5px; font-weight:700; }
.dtx-module[data-done=true] .dtx-module-num { background:#dcfce7; color:#15803d; }
.dtx-module-title { font-size:14px; font-weight:700; line-height:1.4; }
.dtx-module-desc { color:var(--dt-muted,#6b7280); font-size:12px; margin-top:2px; }
.dtx-module-meta { margin-left:auto; color:var(--dt-muted,#6b7280); font-size:12px; white-space:nowrap; padding-top:3px; }
.dtx-lessons { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px 18px; margin-top:9px; }
.dtx-lesson-row { display:flex; align-items:stretch; gap:10px; }
.dtx-lesson-arrow { display:flex; align-items:center; justify-content:center; width:22px; flex:none; color:#aab1bd; }
.dtx-lesson { flex:1; min-width:0; display:flex; align-items:flex-start; gap:9px; padding:9px 11px; text-align:left; border:1px solid var(--dt-border,#e2e6ec); border-radius:9px; background:var(--dt-bg,#fff); color:inherit; }
.dtx-lesson:hover { border-color:#c8d0de; }
.dtx-lesson[data-state=current] { border-color:var(--dt-brand,#4d6bfe); box-shadow:inset 0 0 0 1px var(--dt-brand,#4d6bfe); background:#f7f9ff; }
.dtx-lesson[data-state=completed] { background:#f4fcf7; border-color:#c6ecd5; }
.dtx-lesson[data-state=interrupted] { border-color:#fde68a; background:#fffdf3; }
.dtx-lesson-state { width:18px; height:18px; border-radius:50%; border:1.6px solid #c5ccd8; flex:none; margin-top:2px; display:flex; align-items:center; justify-content:center; color:#fff; }
.dtx-lesson[data-state=current] .dtx-lesson-state { border-color:var(--dt-brand,#4d6bfe); background:var(--dt-brand,#4d6bfe); }
.dtx-lesson[data-state=completed] .dtx-lesson-state { border-color:#22a06b; background:#22a06b; }
.dtx-lesson[data-state=interrupted] .dtx-lesson-state { border-color:#d97706; background:#d97706; }
.dtx-lesson-body { min-width:0; }
.dtx-lesson-top { display:flex; align-items:baseline; gap:8px; }
.dtx-lesson-code { color:var(--dt-muted,#6b7280); font-size:11.5px; font-variant-numeric:tabular-nums; }
.dtx-lesson-title { font-size:13px; font-weight:700; color:var(--dt-text,#1c1f23); }
.dtx-lesson-minutes { margin-left:auto; flex:none; color:var(--dt-muted,#6b7280); font-size:11.5px; white-space:nowrap; }
.dtx-lesson-topics { margin-top:3px; color:var(--dt-muted,#6b7280); font-size:11.5px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }

/* ---------- rail ---------- */
.dtx-rail-card { padding:16px; }
.dtx-rail-head { display:flex; align-items:center; justify-content:space-between; gap:12px; }
.dtx-rail-eyebrow { margin:0; color:var(--dt-muted,#6b7280); font-size:12px; font-weight:600; }
.dtx-rail-title { margin:6px 0 2px; font-size:19px; letter-spacing:-.02em; line-height:1.3; }
.dtx-rail-sub { color:var(--dt-muted,#6b7280); font-size:12.5px; }
.dtx-rail-pills { display:flex; gap:7px; flex-wrap:wrap; margin:12px 0 14px; }
.dtx-rail-progress { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:11px 13px; border-radius:10px; background:var(--dt-surface,#f6f7f9); color:var(--dt-muted,#6b7280); font-size:12px; }
.dtx-rail-progress b { color:var(--dt-text,#1c1f23); font-weight:600; }
.dtx-rail-divider { height:1px; background:var(--dt-border,#eceef2); margin:16px 0; }
.dtx-rail-section { margin:0 0 10px; display:flex; align-items:center; gap:8px; font-size:12.5px; font-weight:700; }
.dtx-rail-item { display:flex; align-items:flex-start; gap:8px; padding:8px 10px; border-radius:9px; background:var(--dt-surface,#f7f8fa); margin-bottom:7px; }
.dtx-rail-item-icon { color:#3155f5; flex:none; margin-top:1px; }
.dtx-rail-item-title { font-size:12.5px; font-weight:600; color:var(--dt-text,#1c1f23); }
.dtx-rail-item-desc { font-size:11.5px; color:var(--dt-muted,#6b7280); margin-top:2px; display:-webkit-box; -webkit-line-clamp:1; -webkit-box-orient:vertical; overflow:hidden; }
.dtx-rail-note { margin-top:14px; padding:12px 14px; border-radius:10px; background:color-mix(in srgb, var(--dt-brand,#4d6bfe) 7%, var(--dt-bg,#fff)); border:1px solid var(--dt-brand-line,#dbe3f4); color:var(--dt-brand-ink,#3155f5); font-size:12px; }
.dtx-answer-card { margin-top:14px; padding:14px 16px; border-radius:12px; background:#f0fdf4; border:1px solid #bbf7d0; }
.dtx-answer-title { display:flex; align-items:center; gap:8px; color:#15803d; font-size:12.5px; font-weight:700; }
.dtx-answer-body { color:#166534; font-size:12px; margin-top:3px; }
.dtx-rail-empty { min-height:360px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:40px 22px; }
.dtx-rail-empty-icon { display:flex; align-items:center; justify-content:center; width:64px; height:64px; border-radius:16px; background:#f1f2f4; color:#6b7280; margin-bottom:16px; }
.dtx-rail-empty-title { font-size:14.5px; font-weight:600; }
.dtx-rail-empty-body { color:var(--dt-muted,#6b7280); font-size:12.5px; margin:4px 0 16px; }
.dtx-stage-steps { display:flex; flex-direction:column; gap:10px; margin:16px 0 20px; }
.dtx-stage-step { display:flex; align-items:flex-start; gap:11px; padding:9px 10px; border-radius:9px; color:var(--dt-muted,#6b7280); font-size:12.5px; }
.dtx-stage-step[data-current=true] { background:#eef2ff; color:var(--dt-brand-ink,#3155f5); font-weight:600; }
.dtx-stage-step-num { display:flex; align-items:center; justify-content:center; width:22px; height:22px; border-radius:50%; border:1px solid #d3d8e0; font-size:10.5px; font-weight:700; flex:none; }
.dtx-stage-step[data-current=true] .dtx-stage-step-num { border-color:var(--dt-brand,#4d6bfe); background:var(--dt-brand,#4d6bfe); color:#fff; }
.dtx-tip { display:flex; gap:10px; margin-top:12px; }
.dtx-tip-icon { display:flex; align-items:center; justify-content:center; width:34px; height:34px; border-radius:10px; background:#eef2ff; color:#3155f5; flex:none; }
.dtx-tip-title { font-size:12.5px; font-weight:600; }
.dtx-tip-body { color:var(--dt-muted,#6b7280); font-size:11.5px; margin-top:1px; }
.dtx-stage-current-title { font-size:21px; font-weight:700; letter-spacing:-.02em; margin:6px 0 0; }
.dtx-stage-current-step { color:var(--dt-muted,#6b7280); font-size:12.5px; margin-top:2px; }

/* ---------- knowledge ---------- */
.dtx-knowledge { display:flex; align-items:stretch; gap:20px; }
.dtx-knowledge-list { flex:0 0 460px; display:flex; flex-direction:column; padding:0; overflow:hidden; }
.dtx-knowledge-head { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:14px 16px; border-bottom:1px solid var(--dt-border,#eceef2); }
.dtx-knowledge-head h2 { margin:0; font-size:16px; }
.dtx-search { position:relative; width:220px; }
.dtx-search svg { position:absolute; left:11px; top:50%; transform:translateY(-50%); color:var(--dt-muted,#6b7280); }
.dtx-search input { width:100%; height:36px; padding:0 10px 0 34px; border:1px solid var(--dt-border,#dfe3ea); border-radius:9px; background:var(--dt-bg,#fff); color:var(--dt-text,#1c1f23); font:inherit; font-size:12.5px; }
.dtx-node-list { overflow:auto; flex:1; }
.dtx-node-row { width:100%; display:flex; align-items:center; gap:10px; padding:11px 15px; border:0; border-bottom:1px solid var(--dt-border,#f0f2f5); background:transparent; text-align:left; color:inherit; }
.dtx-node-row:hover { background:var(--dt-surface,#f8f9fb); }
.dtx-node-row[aria-current] { background:color-mix(in srgb, var(--dt-brand,#4d6bfe) 12%, var(--dt-bg,#fff)); color:var(--dt-text,#1c1f23); box-shadow:inset 3px 0 0 var(--dt-brand,#4d6bfe); }
.dtx-node-icon { width:24px; height:24px; border-radius:50%; flex:none; display:flex; align-items:center; justify-content:center; border:1.6px solid #c5ccd8; color:#fff; }
.dtx-node-icon[data-state=confirmed], .dtx-node-icon[data-state=checked], .dtx-node-icon[data-state=practiced] { border-color:#22a06b; background:#22a06b; }
.dtx-node-icon[data-state=explained] { border-color:#22a06b; color:#22a06b; }
.dtx-node-icon[data-state=weak], .dtx-node-icon[data-state=blocked] { border-color:#d97706; background:#d97706; }
.dtx-node-row[aria-current] .dtx-node-icon { border-color:var(--dt-brand,#4d6bfe); background:var(--dt-brand,#4d6bfe); }
.dtx-node-main { min-width:0; flex:1; }
.dtx-node-title { display:block; font-size:13.5px; font-weight:600; }
.dtx-node-sub { display:block; color:var(--dt-muted,#6b7280); font-size:12px; margin-top:1px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.dtx-node-row .dtx-pill { flex:none; }
.dtx-node-chevron { color:#aab1bd; flex:none; }
.dtx-knowledge-detail { flex:1; min-width:0; padding:22px 24px; overflow:auto; }
.dtx-detail-head h2 { margin:0; font-size:23px; letter-spacing:-.025em; display:inline; }
.dtx-detail-head { display:flex; align-items:center; gap:12px; flex-wrap:wrap; }
.dtx-detail-desc { color:var(--dt-muted,#6b7280); font-size:13px; line-height:1.7; margin:10px 0 0; }
.dtx-detail-section { margin-top:24px; }
.dtx-detail-section h3 { margin:0 0 10px; font-size:13px; font-weight:700; }
.dtx-breadcrumb { display:flex; align-items:center; gap:8px; padding:11px 14px; border-radius:10px; background:var(--dt-surface,#f6f7f9); color:var(--dt-muted,#6b7280); font-size:12.5px; flex-wrap:wrap; }
.dtx-breadcrumb b { color:var(--dt-text,#1c1f23); font-weight:600; }
.dtx-chips { display:flex; gap:8px; flex-wrap:wrap; }
.dtx-chip { display:inline-flex; align-items:center; gap:6px; height:32px; padding:0 12px; border-radius:8px; border:1px solid var(--dt-border,#e2e6ec); background:var(--dt-bg,#fff); font-size:12px; color:var(--dt-text,#1c1f23); }
.dtx-chip[data-state=confirmed] { border-color:#c6ecd5; background:#f4fcf7; }
.dtx-evidence { display:flex; flex-direction:column; gap:10px; }
.dtx-evidence-card { display:flex; align-items:flex-start; gap:12px; padding:14px 16px; border:1px solid var(--dt-border,#e8eaee); border-radius:12px; background:var(--dt-bg,#fff); }
.dtx-evidence-icon { width:36px; height:36px; border-radius:9px; background:#eef2ff; color:#3155f5; display:flex; align-items:center; justify-content:center; flex:none; }
.dtx-evidence-main { flex:1; min-width:0; }
.dtx-evidence-title { font-size:12.5px; font-weight:600; }
.dtx-evidence-note { color:var(--dt-muted,#6b7280); font-size:12px; margin-top:2px; }
.dtx-evidence-side { text-align:right; flex:none; }
.dtx-evidence-when { color:var(--dt-muted,#6b7280); font-size:11px; margin-top:6px; }
.dtx-info-box { display:flex; gap:11px; align-items:flex-start; margin-top:18px; padding:14px 16px; border-radius:12px; background:color-mix(in srgb, var(--dt-brand,#4d6bfe) 7%, var(--dt-bg,#fff)); border:1px solid var(--dt-brand-line,#dbe3f4); }
.dtx-info-box .dtx-info-icon { color:var(--dt-brand-ink,#3155f5); flex:none; margin-top:1px; }
.dtx-info-title { color:var(--dt-brand-ink,#3155f5); font-size:12.5px; font-weight:700; }
.dtx-info-body { display:block; color:var(--dt-muted,#4b5563); font-size:12px; margin-top:2px; }
.dtx-knowledge-empty { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; color:var(--dt-muted,#6b7280); font-size:12.5px; padding:40px; text-align:center; }

/* ---------- lesson tab ---------- */
.dtx-tab { flex:1 1 auto; min-height:0; height:100%; overflow-y:auto; overflow-x:auto; overscroll-behavior:contain; background:var(--dt-bg,#fff); color:var(--dt-text,#1c1f23); font-size:13px; line-height:1.6; padding:18px 18px 30px; text-align:left; }
.dtx-tab * { box-sizing:border-box; }
.dtx-tab h2 { margin:8px 0 0; font-size:21px; letter-spacing:-.025em; line-height:1.3; }
.dtx-tab-head-meta { color:var(--dt-muted,#6b7280); font-size:12px; margin-top:3px; }
.dtx-tab-pills { display:flex; gap:7px; flex-wrap:wrap; margin-top:11px; }
.dtx-tab-progress { display:flex; margin-top:12px; padding:11px 13px; border-radius:10px; background:var(--dt-surface,#f6f7f9); color:var(--dt-muted,#6b7280); font-size:12px; justify-content:space-between; gap:10px; }
.dtx-tab-divider { height:1px; background:var(--dt-border,#eceef2); margin:18px 0; }
.dtx-tab-section { margin:20px 0 10px; display:flex; align-items:center; gap:9px; font-size:13px; font-weight:700; }
.dtx-tab-section .dtx-section-icon { color:#3155f5; }
.dtx-tab-text { color:var(--dt-text,#1c1f23); font-size:13px; line-height:1.75; }
.dtx-tab-text + .dtx-tab-text { margin-top:10px; }
.dtx-tab-concept { padding:12px 14px; border-radius:10px; background:var(--dt-surface,#f7f8fa); color:var(--dt-text,#1c1f23); font-size:12.5px; line-height:1.65; }
.dtx-tab-diagram { border-radius:10px; border:1px solid var(--dt-border,#e8eaee); background:#fafbfc; padding:14px; overflow:auto; font-size:12px; }
.dtx-tab-example { padding:13px 14px; border-radius:10px; background:#f7f8fa; border:1px solid var(--dt-border,#eceef2); }
.dtx-tab-example ol { margin:8px 0 0; padding-left:20px; color:var(--dt-muted,#6b7280); font-size:12.5px; }
.dtx-tab-check { padding:14px 16px; border-radius:12px; background:#f0fdf4; border:1px solid #bbf7d0; }
.dtx-tab-check-title { color:#15803d; font-size:12.5px; font-weight:700; display:flex; gap:8px; align-items:center; }
.dtx-tab-check-body { color:#166534; font-size:12.5px; margin-top:4px; line-height:1.65; }
.dtx-tab-empty { min-height:420px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:40px 20px; }
.dtx-tab-empty-icon { width:78px; height:78px; border-radius:18px; background:#f1f2f4; color:#6b7280; display:flex; align-items:center; justify-content:center; margin-bottom:18px; }
.dtx-tab-empty h2 { margin:0 0 6px; font-size:18px; }
.dtx-tab-empty p { color:var(--dt-muted,#6b7280); font-size:12.5px; margin:0 0 18px; }
.dtx-tab-linkrow { display:flex; gap:10px; flex-wrap:wrap; }
.dtx-tab-outcome { margin-top:16px; padding:13px 14px; border-radius:10px; background:var(--dt-surface,#f7f8fa); }
.dtx-tab-outcome b { display:block; font-size:12px; color:var(--dt-muted,#6b7280); margin-bottom:3px; }


/* stacked next-step variants (waiting / error / version / complete) */
.dtx-next[data-layout=stack] { flex-direction:column; align-items:stretch; }
.dtx-next[data-layout=stack] .dtx-next-actions { flex-direction:row; justify-content:center; align-items:center; min-width:0; flex-wrap:wrap; }
.dtx-next[data-layout=stack] .dtx-next-copy { display:flex; flex-direction:column; }
.dtx-next[data-layout=stack] .dtx-next-body { margin-bottom:2px; }

/* a long ASCII diagram is reference material: keep the lesson short, expand on demand */
.dtx-tab-fold { margin:12px 0; padding:10px 13px; border:1px solid var(--dt-border,#e8eaee); border-radius:10px; background:var(--dt-surface,#f7f8fa); }
.dtx-tab-fold summary { cursor:pointer; color:var(--dt-brand-ink,#3155f5); font-size:12.5px; font-weight:600; }
.dtx-tab-fold[open] summary { margin-bottom:8px; }
.dtx-tab-fold .dt-block { margin:4px 0 0; }

/* override the legacy check-block chrome inside the new tab */
.dtx-tab .dt-check-head { background:transparent; color:#15803d; padding:0; }
.dtx-tab .dt-check-tag { color:#15803d; font-size:11px; letter-spacing:.04em; }
.dtx-tab .dt-check-where { color:#15803d; opacity:1; font-size:11.5px; }
.dtx-tab .dt-check-body { padding:8px 0 0; }
.dtx-tab .dt-check-body .dt-block-md:last-child { margin-bottom:0; }
.dtx-tab .dt-check-hint { margin:0; padding:9px 0 0; border-top:1px dashed #bbf7d0; background:transparent; color:#15803d; }
.dtx-tab .dt-rail-progress { display:none; }

/* insights tab */
.dtx-insights { max-width:980px; margin:0 auto; padding:24px 26px 40px; }
.dtx-insights-head { display:flex; align-items:flex-start; justify-content:space-between; gap:16px; margin-bottom:18px; }
.dtx-insights-eyebrow { margin:0 0 4px; color:var(--dt-brand-ink,#3b56d9); font-size:11.5px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; }
.dtx-insights-head h1 { margin:0; font-size:26px; }
.dtx-insights-sub { margin:6px 0 0; max-width:620px; color:var(--dt-muted,#6b7280); font-size:12.5px; line-height:1.6; }
.dtx-insights-grid { display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:12px; }
.dtx-insight-card { padding:16px 18px; border:1px solid var(--dt-border,#e8eaee); border-radius:12px; background:var(--dt-bg,#fff); }
.dtx-insight-card h2 { display:flex; align-items:center; gap:6px; margin:0 0 8px; font-size:13px; }
.dtx-insight-card h3 { margin:14px 0 4px; color:var(--dt-muted,#6b7280); font-size:11px; text-transform:uppercase; letter-spacing:.04em; }
.dtx-insight-big { margin:0; font-size:30px; font-weight:700; line-height:1.1; }
.dtx-insight-note { margin:4px 0 0; color:var(--dt-muted,#6b7280); font-size:12px; line-height:1.55; }
.dtx-insight-card ul { margin:8px 0 0; padding:0; list-style:none; }
.dtx-insight-card li { display:flex; align-items:baseline; justify-content:space-between; gap:10px; padding:5px 0; border-top:1px solid var(--dt-border,#e8eaee); font-size:12px; }
.dtx-insight-card li span { overflow-wrap:anywhere; }
.dtx-insight-card li b { color:var(--dt-muted,#6b7280); font-weight:500; white-space:nowrap; font-size:11px; }
.dtx-insight-chips { display:flex; flex-wrap:wrap; gap:5px; margin-top:8px; }
.dtx-insight-chips span { padding:2px 6px; border:1px solid var(--dt-border,#e8eaee); border-radius:999px; color:var(--dt-muted,#6b7280); font-size:10.5px; }
.dtx-insight-card .dtx-link { margin-top:10px; display:inline-flex; }
@media (max-width:760px) { .dtx-insights { padding:18px 14px 32px; } .dtx-insights-grid { grid-template-columns:1fr; } .dtx-insights-head { flex-direction:column; } }

/* review tab */
.dtx-review { max-width:760px; margin:0 auto; padding:24px 26px 40px; }
.dtx-review-head { display:flex; align-items:flex-start; justify-content:space-between; gap:16px; margin-bottom:18px; }
.dtx-review-eyebrow { margin:0 0 4px; color:var(--dt-brand-ink,#3b56d9); font-size:11.5px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; }
.dtx-review-head h1 { margin:0; font-size:26px; }
.dtx-review-sub { margin:6px 0 0; max-width:560px; color:var(--dt-muted,#6b7280); font-size:12.5px; line-height:1.6; }
.dtx-review-empty { text-align:center; padding:50px 20px; border:1px dashed var(--dt-border,#e8eaee); border-radius:14px; background:var(--dt-surface,#f7f8fa); }
.dtx-review-empty h2 { margin:12px 0 4px; font-size:20px; }
.dtx-review-empty p { margin:0 auto 16px; max-width:420px; color:var(--dt-muted,#6b7280); font-size:13px; }
.dtx-review-card { padding:24px; border:1px solid var(--dt-border,#e8eaee); border-radius:14px; background:var(--dt-bg,#fff); box-shadow:0 1px 2px rgba(0,0,0,.03); }
.dtx-review-count { margin:0 0 14px; color:var(--dt-muted,#6b7280); font-size:12px; }
.dtx-review-front { font-size:22px; font-weight:650; line-height:1.45; margin-bottom:18px; }
.dtx-review-back { margin-top:18px; padding-top:16px; border-top:1px solid var(--dt-border,#e8eaee); font-size:15px; line-height:1.65; }
.dtx-review-grades { display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:8px; margin-top:20px; }
.dtx-grade { display:flex; flex-direction:column; align-items:flex-start; gap:2px; min-height:52px; padding:8px 10px; border:1px solid var(--dt-border,#e8eaee); border-radius:9px; background:var(--dt-bg,#fff); color:var(--dt-text,#1c1f23); cursor:pointer; text-align:left; }
.dtx-grade span { color:var(--dt-muted,#6b7280); font-size:10.5px; }
.dtx-grade-again { border-color:#fca5a5; } .dtx-grade-hard { border-color:#fcd34d; } .dtx-grade-good { border-color:#93c5fd; } .dtx-grade-easy { border-color:#86efac; }
.dtx-review-undo { display:flex; align-items:center; gap:10px; margin:0 0 14px; padding:8px 10px; border:1px solid var(--dt-border,#e8eaee); border-radius:8px; background:var(--dt-surface,#f7f8fa); font-size:12px; }
.dtx-review-more { margin:14px 0 0; color:var(--dt-muted,#6b7280); font-size:12px; }
@media (max-width:620px) { .dtx-review { padding:18px 14px 32px; } .dtx-review-head { flex-direction:column; } .dtx-review-grades { grid-template-columns:repeat(2, minmax(0,1fr)); } }

.dtx-today { margin-bottom:12px; padding:14px 16px; background:var(--dt-surface,#f7f8fa); border:1px solid var(--dt-border,#e8eaee); border-radius:12px; }
.dtx-today-head { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; }
.dtx-today-eyebrow { margin:0 0 2px; color:var(--dt-brand-ink,#3b56d9); font-size:11.5px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; }
.dtx-today h2 { margin:0; font-size:16px; }
.dtx-today-list { margin:10px 0 0; padding:0; list-style:none; }
.dtx-today-task { display:flex; align-items:baseline; gap:8px; min-height:28px; border-top:1px solid var(--dt-border,#e8eaee); padding:6px 0; font-size:12.5px; }
.dtx-today-task:first-child { border-top:0; }
.dtx-today-dot { width:7px; height:7px; border-radius:50%; background:var(--dt-brand,#4d6bfe); flex:none; }
.dtx-today-title { flex:1 1 auto; min-width:0; overflow-wrap:anywhere; }
.dtx-today-due { color:var(--dt-muted,#6b7280); font-size:11.5px; white-space:nowrap; }
.dtx-today-done { display:inline-flex; align-items:center; gap:4px; padding:2px 7px; border:1px solid var(--dt-border,#e8eaee); border-radius:999px; background:var(--dt-bg,#fff); color:var(--dt-muted,#6b7280); font-size:11px; cursor:pointer; white-space:nowrap; }
.dtx-today-done:hover { color:var(--dt-good,#1f8b4c); border-color:var(--dt-good,#1f8b4c); }
.dtx-today-more { margin:6px 0 0; color:var(--dt-muted,#6b7280); font-size:11.5px; }
.dtx-today .dtx-link { display:inline-flex; align-items:center; gap:5px; font-size:12px; }

.dtx-tab-teachhint { margin:8px 0 0; color:var(--dt-muted,#6b7280); font-size:12px; }
.dtx-tab-actions { display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-top:10px; }
.dtx-tab-actions .dtx-primary, .dtx-tab-actions .dtx-secondary { min-height:36px; padding:0 12px; font-size:12.5px !important; }
.dtx-tab-notice { margin:8px 0 0; padding:8px 10px; border-radius:8px; background:#fffbeb; border:1px solid #fde68a; color:#92400e; font-size:12px; }

/* the lesson is a reading surface: cap line length when the tab is wide */
.dtx-tab-inner { width:100%; max-width:720px; margin:0 auto; }
.dtx-tab .dt-md-table-wrap { margin:12px 0 14px; overflow-x:auto; border:1px solid var(--dt-border,#e8eaee); border-radius:10px; }
.dtx-tab .dt-md-table { width:100%; border-collapse:collapse; font-size:12.5px; line-height:1.55; }
.dtx-tab .dt-md-table th, .dtx-tab .dt-md-table td { padding:8px 10px; border-bottom:1px solid var(--dt-border,#eceef2); text-align:left; vertical-align:top; }
.dtx-tab .dt-md-table th { background:var(--dt-surface,#f7f8fa); color:var(--dt-text,#1c1f23); font-weight:700; white-space:nowrap; }
.dtx-tab .dt-md-table tr:last-child td { border-bottom:0; }
.dtx-tab .dt-md-code { margin:12px 0; padding:12px 14px; border-radius:10px; background:#0f172a; color:#e2e8f0; overflow-x:auto; font:12px/1.6 ui-monospace,SFMono-Regular,Menlo,monospace; }
.dtx-tab .dt-md-code code { font:inherit; white-space:pre; }
.dtx-tab .dt-md-h2, .dtx-tab .dt-md-h3 { margin:20px 0 8px; font-size:15px; line-height:1.4; letter-spacing:-.01em; }
.dtx-tab .dt-md-ul, .dtx-tab .dt-md-ol { margin:8px 0 12px; padding-left:20px; }
.dtx-tab .dt-md-ul li, .dtx-tab .dt-md-ol li { margin:3px 0; }
.dtx-tab .dt-block { margin:0 0 16px; }
.dtx-tab .dt-block + .dt-block { margin-top:20px; }
.dtx-tab .dt-block-label { margin-bottom:8px; }

/* lesson blocks inside the docked tab */
.dtx-tab .dt-block { margin:0 0 14px; }
.dtx-tab .dt-block-label { margin:0 0 7px; display:flex; align-items:center; gap:6px; color:#3155f5; font-size:11.5px; font-weight:700; letter-spacing:0; text-transform:none; }
.dtx-tab .dt-block-label-icon { display:inline-flex; color:#3155f5; }
.dtx-tab .dt-block-md { font-size:13px; line-height:1.75; color:var(--dt-text,#1c1f23); }
.dtx-tab .dt-block-md p { margin:0 0 10px; }
.dtx-tab .dt-block-md p:last-child { margin-bottom:0; }
.dtx-tab .dt-block-md h2, .dtx-tab .dt-block-md h3 { margin:16px 0 8px; font-size:14.5px; }
.dtx-tab .dt-block-md ul, .dtx-tab .dt-block-md ol { margin:6px 0 10px; padding-left:22px; }
.dtx-tab .dt-block-md li { margin:3px 0; }
.dtx-tab .dt-block-text { padding:0; border-radius:0; background:transparent; }
.dtx-tab .dt-block-diagram { border:1px solid var(--dt-border,#e8eaee); border-radius:10px; background:#fafbfc; padding:12px; overflow:auto; }
.dtx-tab .dt-block-diagram .dt-pre { margin:0; white-space:pre-wrap; font-size:11.5px; line-height:1.6; }
.dtx-tab .dt-block-example { border:1px solid var(--dt-border,#eceef2); border-radius:10px; background:#f7f8fa; padding:13px 14px; }
.dtx-tab .dt-block-check { border:1px solid #bbf7d0; border-radius:12px; background:#f0fdf4; padding:14px 16px; }
.dtx-tab .dt-check-head { display:flex; align-items:center; gap:8px; }
.dtx-tab .dt-check-body { color:#166534; font-size:12.5px; line-height:1.65; margin-top:4px; }
.dtx-tab .dt-check-hint { color:#15803d; font-size:11.5px; margin-top:6px; }
.dtx-tab .dt-check-where { color:#15803d; font-size:11.5px; }
.dtx-tab .dt-check-tag { color:#15803d; font-size:11.5px; font-weight:700; }
.dtx-tab .dt-caption { color:var(--dt-muted,#6b7280); font-size:11.5px; }


.dtx-tip-title, .dtx-tip-body, .dtx-hint-title, .dtx-hint-body,
.dtx-info-title, .dtx-info-body, .dtx-how-title, .dtx-how-body,
.dtx-evidence-title, .dtx-evidence-note, .dtx-rail-item-title, .dtx-rail-item-desc,
.dtx-module-title, .dtx-module-desc { display:block; }
.dtx-stagebar .dtx-stage { flex:0 0 auto; }
.dtx-stagebar .dtx-stage-line { flex:1 1 18px; min-width:14px; height:1px; background:#d8dce3; }
.dtx-next[data-kind=complete] .dtx-next-copy { display:flex; flex-direction:column; }


.dtx-main, .dtx-route-card, .dtx-module, .dtx-lesson, .dtx-next, .dtx-card, .dtx-rail-card { min-width:0; }
.dtx-lesson-top { flex-wrap:nowrap; gap:6px; align-items:baseline; }
.dtx-lesson-title { flex:1 1 auto; min-width:0; overflow-wrap:anywhere; }
.dtx-module-head, .dtx-route-head { flex-wrap:wrap; }
.dtx-module-meta { text-align:right; }
.dtx-route-meta { flex-wrap:wrap; }
.dtx-next h2 { overflow-wrap:anywhere; }

.dt-block-code .dt-pre { margin-top:6px; }
.dt-block-quiz { padding:12px 14px; }
.dt-source-refs { margin-top:8px; border-top:1px dashed var(--dt-border,#e8eaee); padding-top:8px; }
.dt-source-ref { display:inline-block; margin:2px 6px 2px 0; padding:3px 8px; border:1px solid var(--dt-border,#e8eaee); border-radius:999px; background:var(--dt-surface,#f7f8fa); color:var(--dt-brand-ink,#3155f5); font-size:11.5px; cursor:pointer; }
.dt-source-preview { margin-top:8px; padding:10px 12px; border:1px solid var(--dt-border,#e8eaee); border-radius:8px; background:var(--dt-surface,#f7f8fa); }
.dt-source-preview-title { margin:0 0 2px; font-weight:600; }
.dt-source-preview pre { max-height:240px; overflow:auto; margin:8px 0 0; white-space:pre-wrap; font:12px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace; }
.dt-quiz-option { display:flex; align-items:flex-start; gap:8px; margin:4px 0; cursor:pointer; }
.dt-quiz-option input { margin-top:4px; }
.dt-quiz-input { width:100%; margin:4px 0 8px; padding:8px 10px; border:1px solid var(--dt-border,#e8eaee); border-radius:7px; background:var(--dt-bg,#fff); color:var(--dt-text,#1c1f23); font:inherit; }
.dt-quiz-recorded { margin:8px 0 0; color:var(--dt-good,#1f8b4c); font-size:12px; }
.dt-flashcard-actions { display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; }
.dt-flashcard-front { margin:6px 0; font-weight:600; }
.dt-block-quiz .dt-quiz-question { margin:10px 0; }
.dt-quiz-prompt { margin:0 0 6px; }
.dt-quiz-options { margin:0 0 8px; padding-left:22px; }
.dt-quiz-options li { margin:3px 0; }
.dt-block-flashcard .dt-flashcard { margin-top:6px; padding:10px 12px; border:1px solid var(--dt-border,#e8eaee); border-radius:8px; }
.dt-flashcard summary { cursor:pointer; font-weight:600; }
.dt-flashcard-back { margin:8px 0 0; color:var(--dt-muted,#6b7280); }
.dt-resource-title { margin:6px 0 2px; font-weight:600; }
.dt-block-comparison .dt-md-table-wrap { margin-top:8px; }

.dt-block-formula { padding:12px 14px; }
.dt-block-formula .dt-formula-body { margin-top:6px; overflow-x:auto; font-size:1.05em; }
.dt-block-formula .dt-formula-body math { display:block; margin:0 auto; }
.dt-math math { display:inline-block; vertical-align:middle; }
.dt-math-source { font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:.95em; }

/* tables and fenced code are produced by the shared block renderer, so style
   them wherever a lesson body is shown (old inline panel included). */
.dt-md-table-wrap { margin:12px 0 14px; overflow-x:auto; border:1px solid var(--dt-border,#e8eaee); border-radius:10px; }
.dt-md-table { width:100%; border-collapse:collapse; font-size:12.5px; line-height:1.55; }
.dt-md-table th, .dt-md-table td { padding:8px 10px; border-bottom:1px solid var(--dt-border,#eceef2); text-align:left; vertical-align:top; }
.dt-md-table th { background:var(--dt-surface,#f7f8fa); color:var(--dt-text,#1c1f23); font-weight:700; white-space:nowrap; }
.dt-md-table tr:last-child td { border-bottom:0; }
.dt-md-code { margin:12px 0; padding:12px 14px; border-radius:10px; background:#0f172a; color:#e2e8f0; overflow-x:auto; font:12px/1.6 ui-monospace,SFMono-Regular,Menlo,monospace; }
.dt-md-code code { font:inherit; white-space:pre; }

/* ---------- responsive ---------- */
@media (max-width:1120px) {
  .dtx-stagebar { gap:6px; padding:10px 12px; }
  .dtx-stage { gap:7px; }
  .dtx-stage-num { width:26px; height:26px; font-size:11.5px; }
  .dtx-stage-label { font-size:12.5px; }
  .dtx-stagebar .dtx-stage-line { min-width:10px; }
  .dtx-rail { flex-basis:300px; width:300px; }
  .dtx-topbar, .dtx-tabs, .dtx-content { padding-left:22px; padding-right:22px; }
  .dtx-knowledge-list { flex-basis:400px; }
}
@media (max-width:900px) {
  .dtx-route { flex-direction:column; align-items:stretch; }
  .dtx-module-toggle { grid-template-columns:auto minmax(0,1fr) auto; }
  .dtx-module-meta { grid-column:2; grid-row:2; text-align:left; padding-top:2px; }
  .dtx-module-chevron { grid-column:3; grid-row:1; }
  .dtx-rail { position:static; width:100%; flex-basis:auto; }
  .dtx-knowledge { flex-direction:column; }
  .dtx-knowledge-list { flex-basis:auto; }
  .dtx-stage-label { font-size:12.5px; }
  .dtx-topbar-project { font-size:14.5px; }
  .dtx-next { align-items:flex-start; flex-direction:column; }
  .dtx-next-actions { width:100%; min-width:0; flex-direction:row; flex-wrap:wrap; }
  .dtx-proposal { flex-wrap:wrap; }
  .dtx-proposal-stats { border-left:0; padding:0; flex:1 1 100%; }
  .dtx-proposal-actions { flex-direction:row; width:100%; }
  .dtx-hero-row { flex-direction:column; }
}
@media (max-width:620px) {
  .dtx-topbar { height:56px; padding:0 14px; }
  .dtx-tabs { padding:0 14px; gap:18px; }
  .dtx-content { padding:16px 14px 40px; }
  .dtx-topbar-page { font-size:15px; }
  .dtx-topbar-divider { display:none; }
  .dtx-topbar-project { font-size:13.5px; }
  .dtx-back span { display:none; }
  .dtx-stagebar { display:grid; grid-template-columns:1fr 1fr; gap:6px 12px; overflow:visible; padding:10px 12px; }
  .dtx-stage { min-width:0; }
  .dtx-stage-label { font-size:11.5px; white-space:normal; }
  .dtx-stage-num { width:24px; height:24px; font-size:11px; }
  .dtx-stage-line { display:none; }
  .dtx-hero { padding:20px; }
  .dtx-hero h1 { font-size:22px; }
  .dtx-project-row { flex-wrap:wrap; gap:12px; }
  .dtx-project-action { width:100%; margin-left:0; }
  .dtx-next h2 { font-size:19px; }
  .dtx-form-card, .dtx-route-card, .dtx-info-card, .dtx-knowledge-detail { padding:18px; }
  .dtx-more-grid { grid-template-columns:1fr; }
  .dtx-lesson-topics { white-space:normal; }
  .dtx-lessons { grid-template-columns:1fr; }
  .dtx-next h2, .dtx-rail-title, .dtx-detail-head h2 { overflow-wrap:anywhere; }
}

/* ---------- focused study ---------- */
.dtx-study-entry { margin-top:12px; display:flex; align-items:center; justify-content:space-between; gap:12px; padding:12px 14px; border:1px solid #dfe6ff; border-radius:11px; background:#f8faff; }
.dtx-study-entry-title { margin:0; font-size:12.5px; font-weight:700; color:var(--dt-text,#1c1f23); }
.dtx-study-entry-body { margin:2px 0 0; font-size:10.5px; line-height:1.5; color:var(--dt-muted,#6b7280); }
.dtx-study-entry .dtx-primary { flex:none; min-height:36px; padding:0 12px; font-size:11.5px !important; gap:5px; }
.dtx-study-entry .dtx-primary svg { width:13px; height:13px; }
.dtx-study { height:100%; min-height:0; overflow-y:auto; display:flex; flex-direction:column; background:var(--dt-sunken,#f5f6f8); color:var(--dt-text,#1c1f23); padding:18px 18px 0; text-align:left; }
.dtx-study * { box-sizing:border-box; }
.dtx-study button { font:inherit; cursor:pointer; }
.dtx-study-top { flex:none; display:flex; align-items:flex-start; gap:10px; }
.dtx-study-heading { min-width:0; flex:1; }
.dtx-study-heading h2 { margin:3px 0 0; font-size:17px; line-height:1.3; letter-spacing:-.015em; overflow-wrap:anywhere; }
.dtx-study-heading p { margin:3px 0 0; color:var(--dt-muted,#6b7280); font-size:10.5px; line-height:1.45; }
.dtx-study-count { flex:none; padding:4px 8px; border-radius:999px; background:var(--dt-bg,#fff); border:1px solid var(--dt-border,#e8eaee); color:var(--dt-muted,#6b7280); font-size:10px; font-weight:700; }
.dtx-study-progress { flex:none; height:2px; margin:13px -18px 0; background:#e6e9f2; overflow:hidden; }
.dtx-study-progress span { display:block; height:100%; background:var(--dt-brand,#4d6bfe); transition:width .25s ease; }
.dtx-study-main { flex:1 0 auto; width:100%; max-width:680px; margin:0 auto; padding:18px 0 16px; }
.dtx-study-stepbar { display:flex; align-items:center; justify-content:space-between; gap:10px; margin:0 2px 9px; color:var(--dt-muted,#6b7280); font-size:10px; font-weight:600; letter-spacing:.02em; }
.dtx-study-stepbar span:last-child { color:var(--dt-brand-ink,#3155f5); }
.dtx-study-card { padding:20px; border:1px solid var(--dt-border,#e8eaee); border-radius:14px; background:var(--dt-bg,#fff); box-shadow:0 5px 20px rgba(17,24,39,.035); }
.dtx-study-card .dt-block { margin:0; }
.dtx-study-card .dt-block + .dt-block { margin-top:18px; }
.dtx-study-card .dt-block-md:first-child { margin-top:0; }
.dtx-study-hint { margin:11px 2px 0; color:var(--dt-muted,#6b7280); font-size:10.5px; line-height:1.5; }
.dtx-study-chat { margin-top:12px; }
.dtx-study-foot { position:sticky; bottom:0; z-index:2; flex:none; display:flex; align-items:center; justify-content:space-between; gap:12px; margin:0 -18px; padding:12px 18px; border-top:1px solid var(--dt-border,#e8eaee); background:rgba(255,255,255,.94); backdrop-filter:blur(12px); }
.dtx-study-foot-actions { display:flex; align-items:center; gap:8px; }
.dtx-study-foot .dtx-primary, .dtx-study-foot .dtx-secondary { min-height:36px; padding:0 13px; font-size:11.5px !important; gap:5px; }
.dtx-study-foot .dtx-primary svg { width:13px; height:13px; }
.dtx-study-exit { font-size:10.5px !important; }
.dtx-study-empty { min-height:420px; justify-content:center; }
.dtx-study-done-wrap { min-height:100%; display:flex; align-items:center; justify-content:center; padding:24px 18px; }
.dtx-study-done { width:100%; max-width:520px; padding:28px; border:1px solid var(--dt-border,#e8eaee); border-radius:16px; background:var(--dt-bg,#fff); box-shadow:0 10px 34px rgba(17,24,39,.045); }
.dtx-study-done-mark { width:42px; height:42px; display:inline-flex; align-items:center; justify-content:center; border-radius:50%; background:#eaf7f0; color:#1f7a4d; margin-bottom:18px; }
.dtx-study-done h2 { margin:5px 0 0; font-size:23px; line-height:1.25; letter-spacing:-.025em; }
.dtx-study-lede { margin:10px 0 0; color:var(--dt-muted,#6b7280); font-size:12.5px; line-height:1.7; }
.dtx-study-facts { display:flex; flex-wrap:wrap; gap:7px; margin-top:20px; padding-top:15px; border-top:1px solid var(--dt-border,#e8eaee); }
.dtx-study-facts span { padding:5px 8px; border:1px solid var(--dt-border,#e8eaee); border-radius:999px; color:var(--dt-muted,#6b7280); font-size:10.5px; }
.dtx-study-facts b { color:var(--dt-text,#1c1f23); }
.dtx-study-done-actions { display:flex; gap:9px; flex-wrap:wrap; margin-top:22px; }
@media (max-width:520px) {
  .dtx-study-entry { align-items:flex-start; flex-direction:column; }
  .dtx-study-entry .dtx-primary { width:100%; }
  .dtx-study { padding:14px 13px 0; }
  .dtx-study-progress { margin-left:-13px; margin-right:-13px; }
  .dtx-study-card { padding:16px; }
  .dtx-study-foot { margin:0 -13px; padding:11px 13px; }
  .dtx-study-foot .dtx-link { display:none; }
  .dtx-study-foot-actions { width:100%; }
  .dtx-study-foot .dtx-primary { flex:1; }
  .dtx-study-done { padding:22px; }
}

/* ---------- home ---------- */
.dtx-home { max-width:1060px; margin:0 auto; padding:26px 30px 44px; }
.dtx-home-head { display:flex; align-items:flex-end; justify-content:space-between; gap:20px; margin-bottom:18px; }
.dtx-home-head h1 { margin:4px 0 0; font-size:30px; line-height:1.15; letter-spacing:-.03em; font-weight:650; }
.dtx-home-date { margin:0 0 3px; color:var(--dt-muted,#6b7280); font-size:12px; }
.dtx-home-hero { display:grid; grid-template-columns:minmax(0,1.45fr) minmax(220px,.75fr); gap:12px; align-items:stretch; }
.dtx-home-copy { position:relative; overflow:hidden; padding:27px 30px; border:1px solid var(--dt-border,#e8eaee); border-radius:17px; background:var(--dt-bg,#fff); box-shadow:0 1px 2px rgba(0,0,0,.025); }
.dtx-home-copy::after { content:''; position:absolute; width:240px; height:240px; right:-95px; top:-130px; border-radius:50%; background:radial-gradient(circle, color-mix(in srgb, var(--dt-brand,#4d6bfe) 10%, transparent), transparent 70%); pointer-events:none; z-index:0; }
.dtx-home-copy > * { position:relative; z-index:1; }
@media (max-width:640px) { .dtx-home-copy::after { display:none; } }
.dtx-home-kicker { margin:0; color:var(--dt-brand-ink,#3155f5); font-size:11px; font-weight:700; letter-spacing:.07em; text-transform:uppercase; }
.dtx-home-copy h2 { margin:12px 0 0; max-width:560px; font-size:25px; line-height:1.25; letter-spacing:-.025em; font-weight:650; }
.dtx-home-meta { margin:6px 0 0; color:var(--dt-muted,#6b7280); font-size:11.5px; }
.dtx-home-lede { margin:12px 0 0; max-width:560px; color:var(--dt-muted,#6b7280); font-size:12.5px; line-height:1.65; }
.dtx-home-actions { display:flex; align-items:center; gap:12px; margin-top:20px; flex-wrap:wrap; }
.dtx-home-side { display:grid; gap:10px; min-width:0; }
.dtx-home-small { min-width:0; padding:16px 17px; border:1px solid var(--dt-border,#e8eaee); border-radius:13px; background:var(--dt-bg,#fff); color:var(--dt-text,#1c1f23); text-align:left; display:flex; flex-direction:column; align-items:flex-start; gap:3px; }
.dtx-home-review { cursor:pointer; transition:.15s ease; }
.dtx-home-review:hover { border-color:#cbd5ff; background:#fbfcff; }
.dtx-home-side-label { display:inline-flex; align-items:center; gap:6px; color:var(--dt-muted,#6b7280); font-size:10.5px; font-weight:650; letter-spacing:.03em; }
.dtx-home-small strong { color:var(--dt-text,#1c1f23); font-size:25px; line-height:1.15; letter-spacing:-.035em; font-weight:650; }
.dtx-home-exam strong { font-size:17px; letter-spacing:-.02em; }
.dtx-home-side-note { max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--dt-muted,#6b7280); font-size:10.5px; line-height:1.45; }
.dtx-home-side-action { display:inline-flex; align-items:center; gap:3px; margin-top:5px; color:var(--dt-brand-ink,#3155f5); font-size:10.5px; font-weight:650; }
.dtx-home-grid { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:12px; margin-top:12px; align-items:start; }
.dtx-home-card { padding:17px 18px; }
.dtx-home-card-head { display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:9px; }
.dtx-home-card-head h2 { margin:0; font-size:13px; letter-spacing:-.01em; }
.dtx-home-empty { margin:8px 0 2px; color:var(--dt-muted,#6b7280); font-size:11.5px; }
.dtx-home-tasks { list-style:none; margin:0; padding:0; }
.dtx-home-tasks li { display:flex; align-items:center; gap:8px; min-height:31px; border-top:1px solid var(--dt-border,#eef0f4); padding:7px 0; font-size:11.5px; }
.dtx-home-tasks li:first-child { border-top:0; }
.dtx-home-task-dot { width:6px; height:6px; flex:none; border-radius:50%; background:var(--dt-brand,#4d6bfe); }
.dtx-home-tasks li span:nth-child(2) { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.dtx-home-tasks small { color:var(--dt-muted,#6b7280); font-size:10px; white-space:nowrap; }
.dtx-home-courses { display:grid; gap:4px; }
.dtx-home-course { display:flex; align-items:center; justify-content:space-between; gap:8px; width:100%; padding:7px 8px; border:1px solid transparent; border-radius:8px; background:transparent; color:var(--dt-text,#1c1f23); text-align:left; cursor:pointer; }
.dtx-home-course:hover { background:var(--dt-surface,#f7f8fa); }
.dtx-home-course[data-current] { background:#f8faff; border-color:#dfe6ff; }
.dtx-home-course span { min-width:0; display:block; }
.dtx-home-course b { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:11.5px; font-weight:600; }
.dtx-home-course small { display:block; margin-top:2px; color:var(--dt-muted,#6b7280); font-size:10px; }
.dtx-home-facts { display:flex; flex-wrap:wrap; gap:7px; margin:11px 0 0; padding-top:10px; border-top:1px solid var(--dt-border,#eef0f4); color:var(--dt-muted,#6b7280); font-size:10px; }
.dtx-home-facts span + span::before { content:'·'; margin-right:7px; color:#c4c9d3; }
@media (max-width:760px) {
  .dtx-home { padding:20px 16px 34px; }
  .dtx-home-head h1 { font-size:26px; }
  .dtx-home-hero { grid-template-columns:1fr; }
  .dtx-home-copy { padding:22px 20px; }
  .dtx-home-copy h2 { font-size:22px; }
  .dtx-home-side { grid-template-columns:1fr 1fr; }
  .dtx-home-grid { grid-template-columns:1fr; }
}
@media (max-width:520px) {
  .dtx-home-side { grid-template-columns:1fr; }
  .dtx-home-head { align-items:flex-start; }
  .dtx-home-date { display:none; }
  .dtx-home-actions .dtx-primary { flex:1; }
}

/* ---------- course ---------- */
.dtx-course { max-width:1060px; margin:0 auto; padding:26px 30px 44px; }
.dtx-course-secondary { display:flex; gap:15px; align-items:center; padding:0 0 13px; }
.dtx-course-head { padding-bottom:19px; border-bottom:1px solid var(--dt-border,#e8eaee); }
.dtx-course-head h1 { margin:5px 0 0; font-size:29px; line-height:1.18; letter-spacing:-.035em; font-weight:650; }
.dtx-course-head > p:not(.dtx-eyebrow):not(.dtx-tab-notice) { max-width:680px; margin:9px 0 0; color:var(--dt-muted,#6b7280); font-size:12.5px; line-height:1.6; }
.dtx-course-facts { display:flex; flex-wrap:wrap; gap:7px; margin-top:14px; }
.dtx-course-facts span { padding:4px 8px; border:1px solid var(--dt-border,#e8eaee); border-radius:999px; color:var(--dt-muted,#6b7280); background:var(--dt-bg,#fff); font-size:10.5px; }
.dtx-course-actions { display:flex; align-items:center; gap:12px; margin-top:17px; flex-wrap:wrap; }
.dtx-course-layout { display:grid; grid-template-columns:minmax(0,1fr) 276px; gap:14px; align-items:start; margin-top:18px; }
.dtx-course .dtx-route-card { margin:0; }
.dtx-course-side { display:grid; gap:11px; }
.dtx-course-card { padding:16px 17px; }
.dtx-course-card h2 { margin:0 0 7px; font-size:12px; letter-spacing:-.01em; }
.dtx-course-card p { margin:0; color:var(--dt-muted,#6b7280); font-size:11.5px; line-height:1.6; }
.dtx-course-card .dtx-course-next-title { margin-bottom:4px; color:var(--dt-text,#1c1f23); font-size:13px; font-weight:650; line-height:1.4; }
.dtx-course-card .dtx-secondary { margin-top:12px; }
@media (max-width:760px) {
  .dtx-course { padding:20px 16px 34px; }
  .dtx-course-head h1 { font-size:25px; }
  .dtx-course-layout { grid-template-columns:1fr; }
  .dtx-course-side { grid-template-columns:1fr 1fr; }
}
@media (max-width:520px) {
  .dtx-course-side { grid-template-columns:1fr; }
  .dtx-course-actions .dtx-primary { flex:1; }
}

/* ---------- course setup: goal -> diagnosis -> course ---------- */
.dtx-course-setup { max-width:760px; margin:0 auto; padding:8px 0 24px; }
.dtx-course-setup-head { padding:14px 0 17px; }
.dtx-course-setup-head h1 { margin:5px 0 0; font-size:27px; line-height:1.2; letter-spacing:-.03em; font-weight:650; }
.dtx-course-setup-head > p:not(.dtx-eyebrow) { margin:8px 0 0; color:var(--dt-muted,#6b7280); font-size:12.5px; line-height:1.6; }
.dtx-course-steps { display:flex; align-items:center; gap:7px; margin:17px 0 0; padding:0; list-style:none; }
.dtx-course-steps li { display:inline-flex; align-items:center; gap:6px; color:var(--dt-muted,#6b7280); font-size:10.5px; }
.dtx-course-steps li + li::before { content:'/'; margin-right:1px; color:#c3c9d4; }
.dtx-course-steps li > span { width:18px; height:18px; display:inline-flex; align-items:center; justify-content:center; border:1px solid var(--dt-border,#e3e6ec); border-radius:50%; font-size:9px; }
.dtx-course-steps li[data-current] { color:var(--dt-text,#1c1f23); font-weight:650; }
.dtx-course-steps li[data-current] > span { border-color:var(--dt-brand,#4d6bfe); color:var(--dt-brand-ink,#3155f5); background:#f8faff; }
.dtx-course-steps li[data-done] > span { border-color:#b7dfc9; color:#1f7a4d; background:#f0faf4; }
.dtx-course-setup-card { padding:25px 27px; border:1px solid var(--dt-border,#e8eaee); border-radius:16px; background:var(--dt-bg,#fff); box-shadow:0 1px 2px rgba(0,0,0,.025); }
.dtx-course-setup-icon { width:38px; height:38px; display:inline-flex; align-items:center; justify-content:center; border-radius:11px; background:#f1f4ff; color:var(--dt-brand-ink,#3155f5); }
.dtx-course-setup-card h2 { margin:15px 0 0; font-size:20px; line-height:1.25; letter-spacing:-.02em; }
.dtx-course-setup-card > p { margin:7px 0 0; color:var(--dt-muted,#6b7280); font-size:12px; line-height:1.65; }
.dtx-course-field { display:block; margin-top:18px; }
.dtx-course-field > span, .dtx-course-budget label > span { display:block; margin-bottom:6px; color:var(--dt-text,#1c1f23); font-size:11.5px; font-weight:650; }
.dtx-course-field textarea, .dtx-course-budget input { width:100%; border:1px solid var(--dt-border,#dfe3ea); border-radius:9px; background:var(--dt-bg,#fff); color:var(--dt-text,#1c1f23); font:inherit; font-size:12.5px; line-height:1.6; }
.dtx-course-field textarea { min-height:78px; resize:vertical; padding:10px 12px; }
.dtx-course-field textarea:focus, .dtx-course-budget input:focus { outline:2px solid #dbe2ff; outline-offset:0; border-color:#aebcff; }
.dtx-course-budget { display:grid; grid-template-columns:1fr 1fr; gap:11px; margin-top:14px; }
.dtx-course-budget input { height:38px; padding:0 10px; }
.dtx-course-setup-actions { display:flex; align-items:center; gap:12px; flex-wrap:wrap; margin-top:20px; }
.dtx-course-setup-waiting { display:flex; align-items:center; gap:9px; margin-top:18px; padding:11px 13px; border-radius:9px; background:#f7f8fc; color:var(--dt-muted,#6b7280); font-size:11.5px; }
.dtx-course-setup-waiting .dtx-spinner { width:13px; height:13px; border-width:1.5px; }
.dtx-course-setup-preview .dtx-course-preview { margin-top:17px; padding:15px; border-radius:10px; background:#fafbff; border:1px solid #e4e9ff; }
.dtx-course-preview-list { margin:14px 0 0; padding:0; list-style:none; border-top:1px solid var(--dt-border,#eef0f4); }
.dtx-course-preview-list li { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:9px 0; border-bottom:1px solid var(--dt-border,#eef0f4); font-size:11.5px; }
.dtx-course-preview-list li b { font-weight:600; }
.dtx-course-preview-list li span { color:var(--dt-muted,#6b7280); font-size:10.5px; white-space:nowrap; }
.dtx-course-setup-notice { margin:14px 0 0; }
@media (max-width:520px) {
  .dtx-course-setup-card { padding:20px 17px; }
  .dtx-course-budget { grid-template-columns:1fr; }
  .dtx-course-steps { gap:4px; }
  .dtx-course-steps li { font-size:9.5px; }
}

.dtx-course-materials { margin-top:22px; padding-top:18px; border-top:1px solid var(--dt-border,#e8eaee); }
.dtx-course-materials-head { display:flex; align-items:baseline; justify-content:space-between; gap:12px; }
.dtx-course-materials-head h3 { margin:0; font-size:12px; font-weight:700; }
.dtx-course-materials-head h3 span { margin-left:6px; color:var(--dt-muted,#6b7280); font-size:9.5px; font-weight:500; letter-spacing:.04em; text-transform:uppercase; }
.dtx-course-materials-head > span { color:var(--dt-muted,#6b7280); font-size:10px; }
.dtx-course-materials > p { margin:5px 0 0; color:var(--dt-muted,#6b7280); font-size:10.5px; line-height:1.55; }
.dtx-course-materials textarea { width:100%; min-height:62px; margin-top:10px; resize:vertical; padding:9px 11px; border:1px solid var(--dt-border,#dfe3ea); border-radius:8px; background:var(--dt-bg,#fff); color:var(--dt-text,#1c1f23); font:inherit; font-size:11.5px; line-height:1.55; }
.dtx-course-materials textarea:focus { outline:2px solid #dbe2ff; border-color:#aebcff; }
.dtx-course-material-row { display:flex; align-items:center; gap:7px; margin-top:7px; flex-wrap:wrap; }
.dtx-course-material-row > input { flex:1; min-width:150px; height:32px; padding:0 9px; border:1px solid var(--dt-border,#dfe3ea); border-radius:8px; background:var(--dt-bg,#fff); color:var(--dt-text,#1c1f23); font:inherit; font-size:11px; }
.dtx-course-material-row .dtx-secondary { min-height:32px; padding:0 10px; font-size:10.5px !important; }
.dtx-course-file { position:relative; overflow:hidden; display:inline-flex; align-items:center; min-height:32px; padding:0 10px; border:1px solid var(--dt-border,#dfe3ea); border-radius:8px; background:var(--dt-bg,#fff); color:var(--dt-text,#1c1f23); font-size:10.5px; white-space:nowrap; cursor:pointer; }
.dtx-course-file input { position:absolute; inset:0; opacity:0; cursor:pointer; }
.dtx-course-material-list { margin:10px 0 0; padding:0; list-style:none; border-top:1px solid var(--dt-border,#eef0f4); }
.dtx-course-material-list li { display:flex; align-items:center; justify-content:space-between; gap:9px; padding:6px 0; border-bottom:1px solid var(--dt-border,#eef0f4); font-size:10.5px; }
.dtx-course-material-list li span { display:inline-flex; align-items:center; gap:5px; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.dtx-course-material-list li small { color:var(--dt-muted,#6b7280); font-size:9.5px; white-space:nowrap; }
.dtx-course-material-error { margin:8px 0 0; color:#b91c1c; }
.dtx-course-assets { margin-top:14px; padding-top:12px; border-top:1px solid var(--dt-border,#eef0f4); }
.dtx-course-assets h3 { margin:0; font-size:11px; }
.dtx-course-assets p { margin:5px 0 8px; color:var(--dt-muted,#6b7280); font-size:10px; line-height:1.55; }
.dtx-course-asset-list { display:grid; gap:7px; margin:8px 0 0; padding:0; list-style:none; }
.dtx-course-asset-list li { display:flex; align-items:center; gap:9px; padding:6px; border:1px solid var(--dt-border,#eef0f4); border-radius:8px; font-size:10px; }
.dtx-course-asset-list img { width:44px; height:36px; object-fit:cover; border-radius:5px; background:#f3f4f6; }
.dtx-course-asset-list li > span { display:flex; flex-direction:column; gap:2px; min-width:0; flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.dtx-course-asset-list small { color:var(--dt-muted,#6b7280); font-size:9px; }

.dtx-study-layout { flex:none; display:inline-flex; align-items:center; gap:5px; height:28px; padding:0 8px; border:1px solid var(--dt-border,#e3e6ec); border-radius:8px; background:var(--dt-bg,#fff); color:var(--dt-muted,#6b7280); font-size:10px; cursor:pointer; }
.dtx-study-layout:hover { color:var(--dt-text,#1c1f23); border-color:#c8d0df; }
.dtx-study-layout svg { width:13px; height:13px; }
@media (max-width:520px) {
  .dtx-study-layout span { display:none; }
  .dtx-study-layout { width:28px; padding:0; justify-content:center; }
}

/* ---------- reference visual pass: compact learning workspace ---------- */
body:not([data-ds-dark-theme]) :is(.dtx-map, .dtx-home, .dtx-course) { --dt-sunken:#f4f6f8; --dt-bg:#fff; --dt-surface:#f7f8fa; --dt-text:#111827; --dt-muted:#6b7280; --dt-border:#e5e7eb; --dt-border-strong:#d7dbe2; --dt-brand:#2563eb; --dt-brand-ink:#1d4ed8; }
.dtx-topbar { height:56px; padding:0 28px; }
.dtx-topbar-page { font-size:15px; font-weight:650; letter-spacing:-.015em; }
.dtx-topbar-project { font-size:13px; }
.dtx-tabs { gap:26px; padding:0 28px; }
.dtx-tabbtn { height:42px; font-size:12px; }
.dtx-tabbtn[aria-current]::after { height:2px; }
.dtx-home { max-width:1140px; padding:22px 28px 38px; }
.dtx-home-head { display:flex; align-items:flex-start; justify-content:space-between; gap:20px; margin-bottom:15px; }
.dtx-home-head h1 { margin:2px 0 0; font-size:27px; line-height:1.15; letter-spacing:-.035em; font-weight:650; font-family:var(--sans); }
.dtx-home-sub { margin:4px 0 0; color:var(--dt-muted,#6b7280); font-size:12px; }
.dtx-home-date { margin:5px 0 0; color:var(--dt-muted,#6b7280); font-size:11px; }
.dtx-home-top { display:grid; grid-template-columns:minmax(0,1.55fr) minmax(220px,.8fr); gap:12px; align-items:stretch; }
.dtx-home-current { display:flex; flex-direction:column; align-items:flex-start; padding:20px 22px; border:1px solid var(--dt-border,#e5e7eb); border-radius:12px; background:var(--dt-bg,#fff); box-shadow:0 1px 2px rgba(17,24,39,.025); }
.dtx-home-current-head { width:100%; display:flex; justify-content:space-between; align-items:center; gap:10px; }
.dtx-home-label { margin:0; color:var(--dt-muted,#6b7280); font-size:10px; font-weight:700; letter-spacing:.07em; text-transform:uppercase; }
.dtx-home-current-fact { color:var(--dt-muted,#6b7280); font-size:10px; }
.dtx-home-current h2 { margin:11px 0 0; font-family:var(--sans); font-size:22px; line-height:1.25; letter-spacing:-.025em; font-weight:650; max-width:600px; }
.dtx-home-meta { margin:4px 0 0; color:var(--dt-muted,#6b7280); font-size:11px; }
.dtx-home-lede { margin:8px 0 0; max-width:600px; color:var(--dt-muted,#6b7280); font-size:11.5px; line-height:1.6; }
.dtx-home-current .dtx-primary { margin-top:16px; min-height:34px; padding:0 13px; font-size:11px !important; gap:5px; }
.dtx-home-current .dtx-primary svg { width:13px; height:13px; }
.dtx-home-exam { padding:18px 19px; border:1px solid var(--dt-border,#e5e7eb); border-radius:12px; background:#fff; }
.dtx-home-exam strong { display:block; margin-top:12px; font-size:21px; line-height:1.2; letter-spacing:-.02em; font-weight:650; }
.dtx-home-exam > p:last-child { margin:7px 0 0; color:var(--dt-muted,#6b7280); font-size:10.5px; line-height:1.55; overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; }
.dtx-home-mid { display:grid; grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr); gap:12px; margin-top:12px; }
.dtx-home-plan, .dtx-home-courses { padding:15px 17px; }
.dtx-home-card-head { display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:8px; }
.dtx-home-card-head h2 { margin:0; font-size:12px; font-weight:650; }
.dtx-home-card-head .dtx-link { display:inline-flex; align-items:center; gap:3px; font-size:10px !important; }
.dtx-home-tasks { list-style:none; margin:0; padding:0; }
.dtx-home-tasks li { display:flex; align-items:center; gap:8px; min-height:29px; border-top:1px solid #f0f2f5; padding:6px 0; font-size:11px; }
.dtx-home-tasks li:first-child { border-top:0; }
.dtx-home-task-check { width:13px; height:13px; flex:none; border:1px solid #cbd2dd; border-radius:4px; background:#fff; }
.dtx-home-tasks li > span:nth-child(2) { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.dtx-home-tasks small { color:var(--dt-muted,#6b7280); font-size:9.5px; white-space:nowrap; }
.dtx-home-empty { margin:8px 0 2px; color:var(--dt-muted,#6b7280); font-size:11px; }
.dtx-home-review { display:flex; flex-direction:column; align-items:flex-start; text-align:left; padding:15px 17px; border:1px solid var(--dt-border,#e5e7eb); border-radius:12px; background:#fff; color:var(--dt-text,#111827); cursor:pointer; }
.dtx-home-review:hover { border-color:#c7d0df; background:#fbfcfe; }
.dtx-home-review .dtx-home-card-head { width:100%; margin:0; }
.dtx-home-review-count { color:var(--dt-brand-ink,#1d4ed8); font-size:20px; font-weight:650; letter-spacing:-.03em; }
.dtx-home-review > p { margin:8px 0 0; color:var(--dt-muted,#6b7280); font-size:11px; }
.dtx-home-review-action { display:inline-flex; align-items:center; gap:3px; margin-top:10px; color:var(--dt-brand-ink,#1d4ed8); font-size:10.5px; font-weight:650; }
.dtx-home-courses { margin-top:12px; }
.dtx-home-courses .dtx-home-course-list { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:4px 14px; }
.dtx-home-courses .dtx-home-course { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:7px 8px; border:1px solid transparent; border-radius:7px; background:transparent; text-align:left; cursor:pointer; }
.dtx-home-courses .dtx-home-course:hover { background:#f8f9fb; }
.dtx-home-courses .dtx-home-course[data-current] { background:color-mix(in srgb, var(--dt-brand,#4d6bfe) 7%, var(--dt-bg,#fff)); border-color:var(--dt-brand-line,#dbe3f4); }
.dtx-home-courses .dtx-home-course b { display:block; font-size:11px; font-weight:600; }
.dtx-home-courses .dtx-home-course small { display:block; margin-top:1px; color:var(--dt-muted,#6b7280); font-size:9.5px; }
.dtx-home-courses .dtx-home-course svg { color:#9aa2b0; flex:none; }
.dtx-home-facts { display:flex; gap:10px; margin:9px 0 0; padding-top:8px; border-top:1px solid #f0f2f5; color:var(--dt-muted,#6b7280); font-size:9.5px; }
@media (max-width:900px) {
  .dtx-home { padding:18px 18px 32px; }
  .dtx-home-top, .dtx-home-mid { grid-template-columns:1fr; }
  .dtx-home-courses .dtx-home-course-list { grid-template-columns:1fr; }
}
@media (max-width:520px) {
  .dtx-home-head h1 { font-size:24px; }
  .dtx-home-current h2 { font-size:19px; }
  .dtx-home-current { padding:17px; }
  .dtx-home-date { display:none; }
}

/* ---------- reference visual pass: course ---------- */
.dtx-course { max-width:1140px; padding:22px 28px 38px; }
.dtx-course-head { padding:0 0 0; border-bottom:0; }
.dtx-course-head h1 { margin:5px 0 0; font-family:var(--sans); font-size:27px; line-height:1.18; letter-spacing:-.035em; font-weight:650; }
.dtx-course-head > p:not(.dtx-eyebrow):not(.dtx-tab-notice) { max-width:720px; margin:7px 0 0; font-size:12px; line-height:1.6; }
.dtx-course-facts { gap:6px; margin-top:11px; }
.dtx-course-facts span { padding:3px 7px; font-size:9.5px; }
.dtx-course-actions { margin-top:13px; gap:10px; }
.dtx-course-actions .dtx-primary { min-height:34px; padding:0 13px; font-size:11px !important; gap:5px; }
.dtx-course-actions .dtx-primary svg { width:13px; height:13px; }
.dtx-course-tabs { display:flex; align-items:center; gap:24px; margin-top:17px; border-bottom:1px solid var(--dt-border,#e5e7eb); }
.dtx-course-tab { position:relative; height:38px; border:0; background:transparent; color:var(--dt-muted,#6b7280); font-size:11.5px; cursor:pointer; padding:0; }
.dtx-course-tab:hover { color:var(--dt-text,#111827); }
.dtx-course-tab[aria-current=page] { color:var(--dt-brand-ink,#1d4ed8); font-weight:600; }
.dtx-course-tab[aria-current=page]::after { content:''; position:absolute; left:0; right:0; bottom:-1px; height:2px; background:var(--dt-brand,#2563eb); }
.dtx-course-layout { grid-template-columns:minmax(0,1fr) 276px; gap:13px; margin-top:14px; }
.dtx-course .dtx-route-card { padding:0; border-radius:11px; overflow:hidden; box-shadow:0 1px 2px rgba(17,24,39,.02); }
.dtx-course .dtx-route-card > header { padding:13px 15px 10px; border-bottom:1px solid var(--dt-border,#e5e7eb); }
.dtx-course .dtx-route-card > header h2 { margin:0 !important; font-family:var(--sans) !important; font-size:13px !important; font-weight:650; }
.dtx-course .dtx-route-card > header p { margin:3px 0 0; font-size:10px; }
.dtx-course .dtx-module { border-color:#eceef2; }
.dtx-course .dtx-module-head { padding:11px 13px; }
.dtx-course .dtx-module-title { font-size:11.5px; }
.dtx-course .dtx-lesson { min-height:45px; padding:8px 12px; }
.dtx-course .dtx-lesson-title { font-size:11px; }
.dtx-course .dtx-lesson-meta { font-size:9.5px; }
.dtx-course-side { gap:9px; }
.dtx-course-card { padding:14px 15px; border-radius:10px; }
.dtx-course-card h2 { margin-bottom:6px; font-size:11px; }
.dtx-course-card p { font-size:10.5px; line-height:1.55; }
.dtx-course-card .dtx-course-next-title { font-size:12px; }
.dtx-course-card .dtx-secondary { min-height:30px; font-size:10px !important; padding:0 9px; }
.dtx-course .dtx-module-actions button { font-size:10px; }
@media (max-width:900px) {
  .dtx-course { padding:18px 18px 32px; }
  .dtx-course-layout { grid-template-columns:1fr; }
  .dtx-course-side { grid-template-columns:1fr 1fr; }
}
@media (max-width:520px) {
  .dtx-course-head h1 { font-size:24px; }
  .dtx-course-tabs { gap:18px; overflow-x:auto; }
  .dtx-course-side { grid-template-columns:1fr; }
}
.dtx-course-info-list { margin:0; padding:0; list-style:none; }
.dtx-course-info-list li { display:flex; justify-content:space-between; padding:5px 0; border-top:1px solid #f0f2f5; color:var(--dt-muted,#6b7280); font-size:10.5px; }
.dtx-course-info-list li:first-child { border-top:0; }

/* ---------- reference visual pass: study full / split ---------- */
.dtx-study-focus { padding:0; background:#f4f6f8; }
.dtx-study-focus .dtx-study-top { padding:14px 26px 0; }
.dtx-study-focus .dtx-study-heading h2 { font-family:var(--sans); font-size:16px; font-weight:650; letter-spacing:-.02em; }
.dtx-study-focus .dtx-study-progress { margin:12px 0 0; }
.dtx-study-focus .dtx-study-focus-layout { display:grid; grid-template-columns:164px minmax(0,760px); justify-content:center; align-items:start; gap:32px; width:min(1080px, calc(100% - 48px)); margin:0 auto; padding:24px 0 18px; flex:1; }
.dtx-study-focus .dtx-study-main { width:100%; max-width:none; margin:0; padding:0; }
.dtx-study-focus .dtx-study-card { border-radius:12px; padding:24px; box-shadow:0 1px 2px rgba(17,24,39,.025); }
.dtx-study-focus .dtx-study-card h2, .dtx-study-focus .dtx-study-card h3 { font-family:var(--sans); }
.dtx-study-focus .dtx-study-stepbar { margin:0 1px 9px; }
.dtx-study-focus .dtx-study-foot { margin:0; padding:12px 26px; }
.dtx-study-rail { padding-top:6px; }
.dtx-study-rail-label { margin:0 0 11px; color:var(--dt-muted,#6b7280); font-size:9.5px; font-weight:700; letter-spacing:.07em; text-transform:uppercase; }
.dtx-study-rail ol { margin:0; padding:0; list-style:none; display:grid; gap:2px; }
.dtx-study-rail li { display:flex; align-items:center; gap:8px; min-height:29px; color:var(--dt-muted,#6b7280); font-size:10.5px; }
.dtx-study-rail-dot { width:17px; height:17px; flex:none; display:inline-flex; align-items:center; justify-content:center; border:1px solid #d6dbe5; border-radius:50%; background:#fff; font-size:8.5px; }
.dtx-study-rail li[data-current] { color:var(--dt-text,#111827); font-weight:650; }
.dtx-study-rail li[data-current] .dtx-study-rail-dot { border-color:var(--dt-brand,#2563eb); color:var(--dt-brand-ink,#1d4ed8); box-shadow:0 0 0 3px #eaf0ff; }
.dtx-study-rail li[data-done] .dtx-study-rail-dot { border-color:#b7dfc9; background:#f1faf5; color:#1f7a4d; }
.dtx-study-focus .dtx-study-count { background:#fff; border-color:var(--dt-border,#e5e7eb); }
.dtx-study-focus .dtx-study-focus-layout + .dtx-study-foot { background:rgba(255,255,255,.95); }
@media (max-width:760px) {
  .dtx-study-focus .dtx-study-focus-layout { grid-template-columns:1fr; width:calc(100% - 28px); padding-top:16px; }
  .dtx-study-rail { display:none; }
  .dtx-study-focus .dtx-study-card { padding:18px; }
  .dtx-study-focus .dtx-study-top { padding:12px 14px 0; }
  .dtx-study-focus .dtx-study-foot { padding:10px 14px; }
}

/* Interactive blocks: slider + step-through */
.dt-block-slider, .dt-block-steps { padding:14px; border:1px solid var(--dt-border,#e5e7eb); border-radius:10px; background:var(--dt-surface,#fbfcff); }
.dt-slider-prompt { margin:8px 0 0; color:var(--dt-muted,#6b7280); font-size:11.5px; line-height:1.6; }
.dt-slider-head { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-top:12px; }
.dt-slider-head code { color:var(--dt-muted,#6b7280); font-size:10.5px; }
.dt-slider-head output { color:var(--dt-brand-ink,#1d4ed8); font-size:11px; font-weight:600; white-space:nowrap; }
.dt-slider-range { width:100%; margin:12px 0 2px; accent-color:var(--dt-brand,#2563eb); }
.dt-slider-chart { display:block; width:100%; height:auto; margin:5px 0 2px; }
.dt-slider-chart text { font-family:var(--sans); font-size:8px; fill:#9aa2b0; }
.dt-steps-frame { margin-top:11px; padding:13px 14px; border:1px solid var(--dt-border,#e8ebf2); border-radius:8px; background:var(--dt-bg,#fff); color:var(--dt-text,#1c1f23); min-height:120px; }
.dt-steps-count { margin:0 0 6px; color:var(--dt-muted,#6b7280); font-size:9.5px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; }
.dt-steps-title { margin:0 0 7px; font-family:var(--sans); font-size:14px; font-weight:650; }
.dt-steps-controls { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-top:10px; }
.dt-steps-controls button { min-height:28px; padding:0 9px; border:1px solid var(--dt-border-strong,#d7dbe2); border-radius:7px; background:var(--dt-bg,#fff); color:var(--dt-text,#374151); font-size:10px !important; }
.dt-steps-controls button:hover:not(:disabled) { border-color:var(--dt-brand-line,#b8c2d2); background:var(--dt-surface,#f8fafc); }
.dt-steps-controls button:disabled { opacity:.45; cursor:default; }
.dt-steps-dots { display:flex; gap:4px; align-items:center; }
.dt-steps-dots i { display:block; width:16px; height:3px; border-radius:3px; background:var(--dt-border,#dfe3ec); }
.dt-steps-dots i[data-on] { background:var(--dt-brand,#2563eb); }
@media (max-width:520px) {
  .dt-slider-head { align-items:flex-start; flex-direction:column; gap:4px; }
  .dt-slider-head output { white-space:normal; }
}

/* Safe inline SVG figure block */
.dt-block-figure { padding:14px; border:1px solid var(--dt-border,#e5e7eb); border-radius:10px; background:var(--dt-surface,#fbfcff); }
.dt-figure-canvas { margin-top:10px; padding:10px; border-radius:8px; background:#fff; border:1px solid #eef0f4; overflow:hidden; }
.dt-figure-canvas svg { display:block; width:100%; height:auto; max-height:360px; }
.dt-block-image { padding:14px; border:1px solid var(--dt-border,#e5e7eb); border-radius:10px; background:var(--dt-surface,#fbfcff); }
.dt-image { display:block; width:100%; height:auto; max-height:420px; object-fit:contain; margin-top:10px; border-radius:8px; background:#fff; border:1px solid #eef0f4; }
.dt-figure-fade svg { animation:dt-figure-fade .7s ease both; }
.dt-figure-pulse svg { animation:dt-figure-pulse 1.8s ease-in-out infinite; }
.dt-figure-draw svg path, .dt-figure-draw svg polyline, .dt-figure-draw svg polygon { stroke-dasharray:1200; stroke-dashoffset:1200; animation:dt-figure-draw 1.4s ease both; }
@keyframes dt-figure-fade { from { opacity:0; transform:translateY(3px); } to { opacity:1; transform:translateY(0); } }
@keyframes dt-figure-pulse { 0%,100% { opacity:1; } 50% { opacity:.72; } }
@keyframes dt-figure-draw { to { stroke-dashoffset:0; } }
@media (prefers-reduced-motion:reduce) {
  .dt-figure-fade svg, .dt-figure-pulse svg, .dt-figure-draw svg path, .dt-figure-draw svg polyline, .dt-figure-draw svg polygon { animation:none; }
}

/* ---------- reference visual pass: review / knowledge / insights ---------- */
.dtx-secondary-head { display:flex; align-items:flex-start; justify-content:space-between; gap:20px; margin-bottom:15px; }
.dtx-secondary-head h1 { margin:4px 0 0; font-family:var(--sans); font-size:27px; line-height:1.18; letter-spacing:-.035em; font-weight:650; }
.dtx-secondary-sub { margin:5px 0 0; max-width:640px; color:var(--dt-muted,#6b7280); font-size:12px; line-height:1.6; }
.dtx-knowledge { display:grid; grid-template-columns:minmax(300px,370px) minmax(0,1fr); align-items:start; gap:12px; }
.dtx-knowledge-list { min-width:0; padding:0; border-radius:11px; overflow:hidden; }
.dtx-knowledge-head { padding:12px 13px; }
.dtx-knowledge-head h2 { margin:0; font-size:12px; font-weight:650; }
.dtx-knowledge .dtx-search { min-width:0; }
.dtx-knowledge .dtx-search input { font-size:10.5px; }
.dtx-node-row { min-height:45px; padding:8px 12px; }
.dtx-node-title { font-size:11px; }
.dtx-node-sub { font-size:9.5px; }
.dtx-knowledge-detail { min-width:0; padding:16px 18px; border-radius:11px; }
.dtx-knowledge-detail h2 { font-size:15px; }
.dtx-knowledge-detail h3 { font-size:11px; }
.dtx-knowledge-detail p, .dtx-knowledge-detail li { font-size:11px; line-height:1.62; }
.dtx-review { max-width:860px; padding:22px 28px 38px; }
.dtx-insights { max-width:1080px; padding:22px 28px 38px; }
.dtx-review-head, .dtx-insights-head { margin-bottom:14px; }
.dtx-review-head h1, .dtx-insights-head h1 { font-family:var(--sans); font-size:27px; line-height:1.18; letter-spacing:-.035em; font-weight:650; }
.dtx-review-eyebrow, .dtx-insights-eyebrow { margin-bottom:3px; font-size:10px; letter-spacing:.08em; }
.dtx-review-sub, .dtx-insights-sub { margin-top:5px; font-size:11.5px; line-height:1.6; }
.dtx-review-card { padding:20px; border-radius:12px; }
.dtx-review-count { margin-bottom:11px; font-size:10.5px; }
.dtx-review-front { margin-bottom:14px; font-family:var(--sans); font-size:20px; font-weight:650; line-height:1.35; }
.dtx-review-back { margin-top:14px; padding-top:13px; font-size:13px; line-height:1.65; }
.dtx-review-grades { gap:7px; margin-top:15px; }
.dtx-grade { min-height:48px; font-size:11px; }
.dtx-grade span { font-size:9px; }
.dtx-review-empty { padding:38px 20px; border-radius:12px; }
.dtx-review-empty h2 { font-size:18px; }
.dtx-insights-grid { gap:10px; }
.dtx-insight-card { padding:14px 15px; border-radius:10px; }
.dtx-insight-card h2 { margin-bottom:7px; font-size:11px; }
.dtx-insight-card h2 svg { width:14px; height:14px; }
.dtx-insight-big { font-size:25px; }
.dtx-insight-note { font-size:10.5px; line-height:1.55; }
.dtx-insight-card h3 { margin:11px 0 3px; font-size:9.5px; }
.dtx-insight-card li { padding:4px 0; font-size:10.5px; }
.dtx-insight-card li b { font-size:9.5px; }
.dtx-insight-chips span { padding:2px 5px; font-size:9.5px; }
@media (max-width:900px) {
  .dtx-knowledge { grid-template-columns:1fr; }
  .dtx-knowledge-list { max-height:360px; }
  .dtx-review, .dtx-insights { padding:18px 18px 32px; }
  .dtx-insights-grid { grid-template-columns:1fr 1fr; }
}
@media (max-width:620px) {
  .dtx-secondary-head h1, .dtx-review-head h1, .dtx-insights-head h1 { font-size:24px; }
  .dtx-review, .dtx-insights { padding:16px 14px 30px; }
  .dtx-review-head, .dtx-insights-head { flex-direction:column; }
  .dtx-insights-grid { grid-template-columns:1fr; }
  .dtx-review-grades { grid-template-columns:repeat(2,minmax(0,1fr)); }
}

/* ---------- reference visual pass: library / welcome ---------- */
.dtx-library { max-width:1060px; margin:0 auto; }
.dtx-library-head { margin:2px 0 15px; }
.dtx-library-head h1 { margin:4px 0 0; font-family:var(--sans); font-size:27px; line-height:1.18; letter-spacing:-.035em; font-weight:650; }
.dtx-library-sub { margin:5px 0 0; color:var(--dt-muted,#6b7280); font-size:12px; line-height:1.6; }
.dtx-library-prompt { display:flex; align-items:center; gap:12px; padding:14px 15px; border-radius:11px; }
.dtx-library-prompt-icon { width:34px; height:34px; flex:none; display:inline-flex; align-items:center; justify-content:center; border:1px solid #dfe3ea; border-radius:50%; color:#4b5563; background:#fff; }
.dtx-library-prompt-copy { flex:1; min-width:0; display:flex; flex-direction:column; gap:2px; }
.dtx-library-prompt-copy b { color:var(--dt-text,#111827); font-size:12px; font-weight:600; }
.dtx-library-prompt-copy span { color:var(--dt-muted,#6b7280); font-size:10.5px; }
.dtx-library-prompt .dtx-primary { min-height:32px; padding:0 11px; font-size:10.5px !important; gap:4px; flex:none; }
.dtx-library-prompt .dtx-primary svg { width:13px; height:13px; }
.dtx-library-section-head { display:flex; align-items:center; justify-content:space-between; gap:12px; margin:20px 0 9px; }
.dtx-library-section-head h2 { margin:0; font-family:var(--sans); font-size:14px; font-weight:650; letter-spacing:-.01em; }
.dtx-library-section-head > span { color:var(--dt-muted,#6b7280); font-size:10px; }
.dtx-project-list { gap:8px; }
.dtx-project-row { gap:11px; padding:10px 12px; min-height:62px; border-radius:9px; box-shadow:none; }
.dtx-project-row:hover { border-color:#cfd6e2; background:#fbfcfe; box-shadow:0 1px 3px rgba(15,23,42,.03); }
.dtx-project-icon { width:38px; height:38px; border-radius:9px; }
.dtx-project-title { font-size:12.5px; font-weight:650; letter-spacing:-.005em; }
.dtx-project-meta { font-size:10px; }
.dtx-project-status .dtx-pill { padding:2px 7px; font-size:9.5px; }
.dtx-project-status .dtx-pill svg { width:12px; height:12px; }
.dtx-project-action { height:30px; padding:0 10px; border-radius:7px; font-size:10.5px !important; gap:4px; }
.dtx-project-action svg { width:13px; height:13px; }
@media (max-width:620px) {
  .dtx-library-head h1 { font-size:24px; }
  .dtx-library-prompt { align-items:flex-start; flex-wrap:wrap; }
  .dtx-library-prompt-copy { flex-basis:calc(100% - 50px); }
  .dtx-library-prompt .dtx-primary { margin-left:46px; }
  .dtx-project-row { min-height:58px; }
  .dtx-project-action { width:auto; margin-left:0; }
}
/* ---------- production scene player (research-informed, not Scene Lab) ---------- */
.dt-scene { border:1px solid var(--dt-border,#e5e7eb); border-radius:12px; background:var(--dt-bg,#fff); overflow:hidden; }
.dt-scene-head { display:flex; align-items:baseline; gap:9px; padding:11px 13px 8px; }
.dt-scene-eyebrow { font-size:10px; font-weight:700; letter-spacing:.04em; text-transform:uppercase; color:var(--dt-muted,#6b7280); }
.dt-scene-title { font-size:13px; font-weight:650; color:var(--dt-text,#111827); }
.dt-scene-stage { background:var(--dt-surface,#fbfcff); padding:8px 10px; }
.dt-scene-svg { display:block; width:100%; height:auto; max-height:430px; }
.dt-scene-controls { display:flex; align-items:center; gap:6px; padding:8px 12px; border-top:1px solid var(--dt-border,#eef0f4); flex-wrap:wrap; }
.dt-scene-controls button { font:inherit; font-size:11px; border:1px solid var(--dt-border,#dfe3ea); border-radius:7px; background:var(--dt-bg,#fff); color:var(--dt-text,#111827); padding:5px 8px; cursor:pointer; }
.dt-scene-controls button:hover { background:var(--dt-surface,#f7f8fa); }
.dt-scene button:focus-visible, .dt-scene input:focus-visible { outline:2px solid var(--dt-brand,#2563eb); outline-offset:2px; }
.dt-scene-icon { min-width:32px; font-size:13px !important; }
.dt-scene-small { white-space:nowrap; }
.dt-scene-range { flex:1; min-width:120px; accent-color:var(--dt-brand,#2563eb); }
.dt-scene-time { font-size:10px; color:var(--dt-muted,#6b7280); min-width:45px; text-align:right; font-variant-numeric:tabular-nums; }
.dt-scene-params { display:flex; flex-wrap:wrap; gap:10px; align-items:center; padding:8px 12px; border-top:1px solid var(--dt-border,#eef0f4); }
.dt-scene-label { font-size:10px; font-weight:650; color:var(--dt-muted,#6b7280); text-transform:uppercase; letter-spacing:.04em; }
.dt-scene-param { display:inline-flex; align-items:center; gap:7px; font-size:11px; color:var(--dt-text,#111827); }
.dt-scene-param input { width:115px; accent-color:var(--dt-brand,#2563eb); }
.dt-scene-param output { min-width:44px; text-align:right; color:var(--dt-brand-ink,#1d4ed8); font-size:10px; font-variant-numeric:tabular-nums; }
.dt-scene-narration { padding:8px 12px; font-size:11.5px; line-height:1.55; color:var(--dt-muted,#4b5563); border-top:1px solid var(--dt-border,#eef0f4); }
.dt-scene-checkpoints { display:flex; flex-wrap:wrap; gap:5px; align-items:center; padding:8px 12px; border-top:1px solid var(--dt-border,#eef0f4); }
.dt-scene-checkpoint { font:inherit; font-size:10px; border:1px solid var(--dt-border,#e5e7eb); border-radius:999px; background:var(--dt-bg,#fff); padding:4px 8px; color:var(--dt-muted,#4b5563); cursor:pointer; }
.dt-scene-checkpoint.is-active { border-color:var(--dt-brand,#2563eb); color:var(--dt-brand-ink,#1d4ed8); background:#eff6ff; }
.dt-scene-checkpoint-card { margin:0 12px 10px; padding:9px 11px; border:1px solid #bfdbfe; border-radius:9px; background:#eff6ff; font-size:11.5px; }
.dt-scene-checkpoint-card strong { display:block; margin-bottom:3px; color:#1e3a8a; }
.dt-scene-checkpoint-card p { margin:0 0 7px; color:#1e40af; line-height:1.5; }
.dt-scene-reduced-hint { margin:0; padding:0 12px 9px; font-size:10px; color:var(--dt-muted,#6b7280); }
.dt-scene-fallback { margin:0; padding:14px; border:1px dashed var(--dt-border-strong,#fca5a5); border-radius:10px; background:#fff7f7; color:#7f1d1d; font-size:12px; line-height:1.6; }
.dt-scene-fallback p { margin:0 0 7px; }
.dt-scene-fallback p:last-child { margin-bottom:0; color:#4b5563; }
.dt-scene-loading { padding:14px; color:var(--dt-muted,#6b7280); font-size:12px; }
@media (max-width:520px) { .dt-scene-param { width:100%; } .dt-scene-param input { flex:1; width:auto; } }
`
