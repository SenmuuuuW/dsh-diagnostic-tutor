# Direction C — Implementation Report

Branch `feat/v1.2.0-workspace-redesign` (not merged, not published). Supersedes
the earlier `DIRECTION-C-IMPLEMENTATION-REPORT.md` and `DIRECTION-C-STATUS-FINAL.md`,
which overstated completion and have been removed.

## Test baseline and current results

| Check | Baseline `55f8e06` | Branch HEAD |
|---|---|---|
| `tsc --noEmit` | pass | pass |
| `vitest run` | 769 / 73 files | **784 / 75 files** (769 original + 15 new) |
| `npm run build` | pass | pass |
| Browser regression `scripts/path-check.mjs` | 31/31 | **31/31** |
| Direction C capture (`scripts/direction-c-capture.mjs`) | — | 20 screens, 0 horizontal overflow, 0 console errors |

The earlier "270 failures" came from overlapping concurrent `vitest` runs plus a
self-approved scene that threw at import time. Both are gone. No test was
skipped or weakened.

## Verified (tests and/or browser)

- **DiagnosticCheck in the real quiz pipeline.** Single multiple-choice quizzes
  render through `DiagnosticCheck` (`src/client/blocks.tsx`). It uses real radio
  inputs and the existing `interaction.submit` / `onRecorded` path. It never reads
  the answer key and never says correct/incorrect. Recorded responses restore
  locked, submit failures stay visible, and with no interaction the quiz is
  read-only. Covered by `tests/study-v2.test.tsx` and the existing quiz tests.
- **Study v2 (rail + footer + mobile sheet).** The rail can revisit steps but
  cannot skip an unanswered practice step (this was a real evidence-gate bypass
  in the first version). Scene position persists via `sceneInitial` /
  `sceneProgress`. The finish screen shows factual counts only. Below 900px the
  rail moves into a bottom sheet opened from the footer.
- **Layout and theme fixes.** Study fills its host (the footer was below the
  fold). Dark mode now reaches Study, Home, Course, Knowledge, Review and
  Insights. A light-token override from commit `80eaa2d` had forced those pages
  light in dark mode; this predates the branch. Slider, step-through, figure,
  image and scene panels now use theme tokens.
- **Course.** Added the sub-tab styles, which were missing at baseline (the
  buttons rendered as native buttons). Current module auto-expands (already
  present).
- **Home.** Course count matches the listed course; spacing fixed.
- **Top bar.** The two mobile back buttons now have distinct icons and
  accessible names.

## Interactive Matrix Stage — built, NOT approved

`research/dynamic-lesson-engine/proposals/ml-1-2-matrix-stage.json`
(generator: `scripts/generate-ml-1-2-matrix-proposal.mjs`):

- Sliders: w1, w2, w3, highlighted row, and length of w (2–4) for the mismatch test.
- Fixed X (4×3); each prediction bar is |rowᵢ · w|, drawn left of the axis when negative.
- When len(w) ≠ 3 the outputs hide and a repair message appears.
- `tests/matrix-stage-proposal.test.ts` checks the multiplication against
  hand-computed values (including the lesson's worked example = 6), the
  mismatch behaviour, the row highlight, validation and visual lint (0 errors,
  2 low-contrast warnings), and that `checkSceneGate` reports
  **approved = false**.
- Rendered and exercised in Scene Lab.

The self-approval in `src/scene/approved.ts` was reverted; that file matches
baseline. To use the scene in lessons, a human has to approve it via
`scripts/scene-candidate-review.mjs` (TTY + typed `APPROVE` + `--reviewer`).
Persistence works through the existing `SceneProgress` path once it is approved.

## DSH host investigation

- The documented rc.2 workflow (`docs/handoff/HANDOFF-TEST.md`) extracts the
  desktop app's bundled runtime. **The installed app now ships 0.2.2-rc.5, not
  rc.2**, so rc.2 itself could not be tested.
- On rc.5, in an isolated `DSH_HOME=/tmp/udt-dc-home`: the branch tarball
  installed, the host booted, the Learning map entry appeared, there was no
  Skill warning and no client exceptions, and `/diagnostic-tutor/api/scene-config`
  answered (dynamic scenes disabled, only the unit circle approved). Screenshot:
  `direction-c/dsh-rc5-boot.png`.
- **Not done:** a real Goal → diagnosis → lesson → quiz run with a model. That
  needs the tester's own DeepSeek credentials, and none were used.

## Not done / remaining blockers

1. **Matrix Stage approval** — requires a human reviewer (by design).
2. **Real-model E2E** on the host — needs credentials; quiz submission against a
   live runtime is verified only in jsdom tests. The preview fixture has no
   answer endpoint, so its quiz is read-only.
3. **rc.2 specifically** — not available locally; tested on rc.5 instead.
4. **Direction C hints and Ask-Tutor handoff** — not implemented. DiagnosticCheck
   has no hint or tutor button: there is no host API for sending to chat, and
   the quiz schema has no hint field. Adding either would need a contract decision.
5. **Figma source** — not available in the workspace. The work follows
   `docs/DIRECTION-C-MAPPING.md`, not a pixel comparison.
6. Course tab label kept as "Modules & lessons" (not renamed to "Syllabus & Route").

## Screenshots

`docs/v1.2/direction-c/`: study-1440 / 900 / 400 / 1440-dark / 400-sheet;
home, course, knowledge, insights and review each at 1440, 400 and 1440-dark;
dsh-rc5-boot; `report.json` holds the layout metrics.
