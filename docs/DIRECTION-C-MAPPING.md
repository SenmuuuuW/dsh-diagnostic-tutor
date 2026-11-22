# Direction C Implementation Mapping
**Status**: Phase 1 — Implementation Planning  
**Branch**: `feat/v1.2.0-workspace-redesign`  
**Date**: 2026-11-21

---

## Overview

This document maps Direction C visual/interaction patterns to v1.2's existing Runtime-based architecture. Direction C is a **design and UX reference** for the Interactive Learning Workspace redesign—not a code template or demo data source. All mappings preserve Teaching Skill control, learner-driven progression, and evidence integrity.

---

## Phase 1: Component Mapping

### A. Interactive Study Layout

| Aspect | Direction C | v1.2 Current | Mapping Strategy | Runtime Contract |
|--------|-------------|--------------|------------------|------------------|
| **Header** | 52px fixed, breadcrumb + step counter + "Ask Tutor" | StudySessionV2 (minimal header) | Adopt DC's header structure, wire to StudyProgress | StudyProgress.currentStepIndex, .totalSteps |
| **Rail/Sidebar** | Toggleable lesson-step list (desktop), collapsible outline (mobile) | None (vertical list implied) | Add step navigator rail using PathView curriculum | Curriculum.items (read-only) |
| **Main Content** | Scrollable lesson block area, centered reading | LessonBody renders blocks sequentially | Keep LessonBody, adjust max-width + padding for reading focus | StoredBlock[] + LessonBody component |
| **Footer Navigation** | Previous/Next buttons below content | Implicit (learner scrolls to Continue) | Add step nav footer, disable when at bounds | StudyProgress.currentStepIndex |
| **Mobile Behavior** | Header + modal overlays (outline, tutor) for navigation | No dedicated patterns yet | Use sheet/modal for outline + tutor on mobile | Same as desktop, layout adapts |

**Files to modify/create**:
- `src/client/study-v2.tsx` → upgrade header + add rail + footer nav
- `src/client/study-v2-styles.ts` → add rail styles, responsive adjustments
- New: `src/client/study-rail.tsx` → reusable step navigator
- New: `src/client/study-nav-footer.tsx` → prev/next controls

**Preserved from v1.2**:
- StudySessionV2 state machine
- Progress reporting (450ms timer, 200ms debounce)
- Block rendering via LessonBody
- Study persistence (block scroll, quiz responses)

---

### B. Lesson Block Rendering

| Content Type | Direction C Pattern | v1.2 LessonBody | Integration |
|--------------|-------------------|-----------------|-------------|
| **Text** | Variable-width reading (narrow measure), tight tracking on headings | Rendered via markdown/HTML | Adjust max-width, line-height, margin for reading comfort |
| **Formulas** | Inline KaTeX + display equations, careful spacing | Already supported (KaTeX render) | Extend spacing tokens, ensure responsive |
| **Diagrams/Figures** | Responsive SVG, centered, max-width constraint | Image blocks supported | Ensure alt text, responsive scaling |
| **Examples** | Callout boxes with consistent styling | Example block type | Use DC's border + accent color treatment |
| **Comparisons** | Side-by-side or stacked, responsive | Comparison block type | Adapt to responsive grid layout |
| **Quiz** | Discrete quiz component with options + feedback | Quiz block type | Migrate to DC's DiagnosticCheck pattern |
| **Scenes** | Full-width experimental canvas (when approved) | Scene block type (flag-gated) | Interactive Matrix Stage as reference implementation |

**Key Integration Point**: `LessonBody` already handles block dispatch. Direction C improves **visual treatment**, not core dispatch logic.

---

### C. Quiz/Check Component (DiagnosticCheck → v1.2 Quiz)

**Direction C's DiagnosticCheck**:
- Multiple-choice or interactive selection
- Selected state → submitted state → feedback (correct/incorrect)
- Hint button (shows clue, tracks hint usage)
- Tutor handoff button (sends context + selections)
- Focus management + reduced-motion support

**v1.2 Quiz Block**:
- Renders options via `.dtx-quiz-option` elements
- Stores response in StudyProgress.responses[blockId]
- No hint mechanism
- No tutor integration yet

**Mapping**:
```
DiagnosticCheck state = {
  selected: CheckOptionId | null,     // User's current choice (before submit)
  submitted: CheckOptionId | null,    // Submitted answer (locked)
  tried: CheckOptionId[],             // History of attempts
  hint: boolean                       // Hint revealed
}

v1.2 QuizResponse = {
  blockId: string,
  answer: string,                     // The selected option
  timestamp: number,
  evidence?: { type, source }         // Evidence from Teaching Skill
}
```

**Implementation**:
1. Create `src/client/diagnostic-check.tsx` adapting Direction C pattern
2. Wire selected/submitted/tried to QuizResponse via StudyProgress callback
3. Add hint mechanism (optional, stored in StudyProgress but not sent to backend)
4. Add tutor handoff button (see Tutor Integration section below)
5. Preserve existing quiz styling fallback for non-DiagnosticCheck quizzes

---

### D. Interactive Matrix Stage Integration

**What Direction C Shows**:
- Interactive explorer: adjust weight sliders, observe shape changes
- Real-time computation: show basis/output/mismatch
- Tutor hints: contextual suggestions for weight adjustments
- Clear pedagogy: learner discovers weight → shape relationship

**v1.2 Constraint**:
- Scenes are flag-gated via Teaching Skill approval
- UI cannot invent mastery evidence
- Block identity must remain stable

**Integration Strategy**:

1. **Do NOT hardcode Machine Learning 1.2 as demo**
   - Interactive Matrix Stage is for Machine Learning 1.2 specifically
   - If other courses need interactive content, they go through the Scene approval pipeline

2. **Implement as a Scene block type**
   ```typescript
   type SceneBlock = StoredBlock & {
     type: 'scene',
     sceneId: string,              // e.g., 'ml-matrix-1-2'
     sceneVersion: string,
     params: {                      // Learner-controlled parameters
       row?: number,
       weights?: number[],
       mismatchTest?: boolean
     },
     approved: boolean              // Teaching Skill control
   }
   ```

3. **Preserve state safely**
   - Scene params are study-persistent (scroll position recovery)
   - Scene interactions (weight changes) are NOT evidence
   - Only explicit submit/check interactions generate evidence
   - Teaching Skill determines mastery, not exploration

4. **Tutor integration**
   - Scene can offer suggestions (e.g., "try adjusting w₁")
   - Suggestions are not prescriptive
   - Tutor hand-off includes scene context (current params, attempt count)

**Files**:
- `src/client/interactive-matrix-stage.tsx` ← adapt from Direction C
- `src/client/lesson-body.tsx` ← add scene dispatch case
- `src/contract.ts` ← extend StoredBlock union to include SceneBlock
- `src/path.ts` ← add scene state preservation

---

### E. Course Workspace (FocusedCourse → CoursePageV2)

**Direction C Patterns**:
- Tab navigation: Syllabus & Route | Evidence | Insights
- Module expansion with current-lesson highlight
- Lesson cards: code, duration, topics, status (planned/current/completed)
- Side panel (desktop): route info, stats

**v1.2 Existing**:
- CoursePageV2 already has tabs (Modules, Knowledge, Insights)
- Module expansion working
- Lesson cards rendering real PathView data
- Side panel showing course info

**Mapping** (mostly alignment, not replacement):

| Feature | DC | v1.2 | Action |
|---------|----|----|--------|
| **Tab names** | "Syllabus & Route" | "Modules & Lessons" | Rename for clarity |
| **Tab names** | "Knowledge & Evidence" | "Knowledge & Evidence" | ✓ Already aligned |
| **Tab names** | "Insights & Review" | "Insights & Review" | ✓ Already aligned |
| **Module headers** | Module number + title + description + duration | Module title + description | Add number, duration metadata |
| **Lesson cards** | Status icon (✓/•/○) + code + duration + topics | Status icon + title + code | Reorder to match DC visual hierarchy |
| **Expansion** | Auto-open current module + allow manual toggle | Manual toggle only | Add auto-open for current |
| **Side panel** | Route version + lesson count + completion | Route version + stats | ✓ Already present |
| **Mobile** | Stacked single-column | Stacked | ✓ Already responsive |

**Implementation** (minimal, mostly styling):
1. Update `course-page-v2.tsx` tab labels
2. Update lesson card render order (code first, duration right)
3. Add module auto-expand logic
4. Adjust spacing/typography via tokens
5. All Runtime logic unchanged (PathView → route.modules → lessons)

---

### F. Tutor Handoff Integration

**Direction C Pattern**:
- "Ask Tutor" button in header (desktop) or modal (mobile)
- Shows context: lesson/step, current state (explorer params, check response, hint usage)
- Pre-written suggestions (3–4 topic-specific prompts)
- Sends context to DeepSeek Harness chat
- Replies appear there, not in Diagnostic Tutor

**v1.2 Status**:
- No tutor integration yet
- Could feasibly send message to chat (requires host API)

**Safe Integration** (Phase 4 / Post-Launch):
1. Gather tutor context from Study state:
   ```typescript
   TutorContext = {
     lesson: { id, code, title },
     step: { index, total },
     blockId: string,
     blockType: 'quiz' | 'scene' | 'text' | ...,
     state: {
       quizSelected?: CheckOptionId,
       quizSubmitted?: CheckOptionId,
       sceneParams?: { row, weights, ... },
       hintRevealed?: boolean
     }
   }
   ```

2. Pre-written suggestions (stored in design-text.ts):
   - For quiz: "Show a worked example", "Explain this concept more"
   - For scene: "What if I change w₁?", "Show me the math"
   - Generic: "I'm stuck", "What's next?"

3. UI shows suggestions, learner picks or types custom query
4. Send to chat via (confirmed DSH Host API in Phase 4)
5. Replies appear in host chat, not Diagnostic Tutor

**For Phase 2** (this implementation):
- Add button + modal/panel UI
- Show context + suggestions
- Disable send (note: "feature coming soon, replies in DeepSeek Harness")
- Full integration deferred to Phase 4 pending Host API confirmation

---

### G. Responsive Breakpoints & Layout

**Direction C Assumed Breakpoints**:
- Desktop: 1440px (rail visible, two-column layouts)
- Tablet: 900px (rail collapsible, single column)
- Mobile: 400px–600px (overlay modals, bottom sheets)

**v1.2 Already Implements**:
- Desktop (1440px), tablet (900px), mobile (400px)
- Fluid typography (clamp-based)
- Touch-safe targets (44px minimum)

**Direction C Improvements**:
- Rail width optimized for step list (200–240px)
- Main content max-width for reading comfort (600–750px)
- Modal/sheet transitions for mobile overlays
- Smooth scroll anchoring for modal-triggered scrolls

**Implementation**:
- Extend existing breakpoint logic
- Add rail width + main max-width constraints
- Use existing modal/sheet patterns (already in codebase)

---

## Phase 2: Implementation Priority & Contracts

### Study Redesign (Highest Priority)

**Goal**: Make Interactive Study the visual/interaction focus of the redesign.

**Contracts**:
- Input: StudyState (current lesson, block index, responses, progress)
- Output: StudyProgress (step advanced, response recorded, evidence generated)
- Side effect: Study persistence (scroll position, quiz response, scene params)
- Never: auto-advance, invented mastery, bypass evidence pipeline

**Files to implement**:
1. `src/client/study-v2.tsx` ← core Study container
2. `src/client/study-rail.tsx` ← new: step navigator
3. `src/client/study-nav-footer.tsx` ← new: prev/next nav
4. `src/client/diagnostic-check.tsx` ← new: quiz component
5. `src/client/interactive-matrix-stage.tsx` ← new: scene component
6. `src/client/study-v2-styles.ts` ← extend: layout + spacing

**Expected test impact**:
- 769/769 existing tests should pass (no contract breaking)
- 31/31 browser tests should pass (no layout regressions)
- New study layout may require screenshot updates

---

### Course Redesign (Second Priority)

**Goal**: Polish CoursePageV2 to match Direction C structure.

**Contracts**:
- Input: PathView (route, modules, lessons, attempt status)
- Output: navigation (openLesson, openKnowledge, openInsights)
- Side effect: none (read-only)

**Files to modify**:
1. `src/client/course-page-v2.tsx` ← minor: tab names, card order, auto-expand
2. `src/client/course-page-v2-styles.ts` ← minor: spacing adjustments

**Expected test impact**:
- No new tests needed
- Existing tests pass (interface unchanged)
- Screenshots update for tab label + card reordering

---

### Interactive Components (Third Priority)

**Goal**: Implement Interactive Matrix Stage as a production-ready, scoped component.

**Contracts**:
- Input: SceneBlock (scene ID, params, approval flag)
- Output: scene params (learner-adjusted row/weights)
- Side effect: study-persistent state (params saved on scroll)
- Never: generate evidence directly, prescribe correct answers

**Files to implement**:
1. `src/client/interactive-matrix-stage.tsx` ← new: interactive explorer
2. `src/client/lesson-body.tsx` ← extend: scene dispatch
3. `src/contract.ts` ← extend: SceneBlock type
4. `src/path.ts` ← extend: scene state persistence

---

### Home, Knowledge, Review, Insights (Lower Priority)

**Goal**: Visual consistency via design tokens, no major restructuring.

**Approach**:
- Extend color/typography tokens to match Direction C palette
- Apply to existing pages (HomePageV2, KnowledgeView, ReviewCard, InsightsView)
- No major layout changes

---

## Phase 3: Runtime Contract Preservation

### StudyProgress State Machine

```typescript
// What must NOT change:
interface StudyProgress {
  courseId: string,
  lessonId: string,
  currentBlockIndex: number,              // Must persist across refresh
  responses: Record<blockId, QuizResponse>,  // Must be immutable after submit
  sceneParams: Record<blockId, SceneState>,  // May change, persists
  hintRevealed: Record<blockId, boolean>,    // For tracking, not evidence
  timestamp: number                       // When study started
}

// Contracts:
// 1. currentBlockIndex is learner-driven only via Continue button
// 2. responses are Teaching Skill-generated, UI never invents them
// 3. sceneParams are UI state only, not evidence
// 4. hintRevealed helps Teaching Skill decide mastery, doesn't claim it
```

### Evidence Integrity

```typescript
// Quiz evidence:
{
  type: 'quiz_response',
  blockId: string,
  answer: string,
  timestamp: number,
  hint: boolean,              // Teaching Skill notes if hint was used
  source: 'learner'           // Never 'ui' or 'inferred'
}

// Scene evidence (if any):
{
  type: 'scene_exploration',
  blockId: string,
  finalParams: { row, weights },
  attemptCount: number,
  source: 'learner'
}
// Scene exploration is NOT mastery evidence.
// Teaching Skill may use it to refine next activity.
```

---

## Phase 4: Testing & Validation

### Unit Tests (769 → keep ≥769)
- Study state machine logic
- Block rendering dispatch
- Quiz response recording
- Scene param persistence

### Browser Regression (31 → keep 31)
- Study layout: desktop, tablet, mobile
- Course layout: tabs, modules, expansion
- Quiz rendering: options, feedback
- Scene rendering: matrix stage (desktop/mobile)
- Modal/overlay behavior: outline, tutor

### Manual Verification
1. **Desktop 1440px**: Study header + rail + main + footer visible, readable
2. **Tablet 900px**: Rail collapses, main content full-width, responsive
3. **Mobile 400px**: Modals for outline/tutor, header compact
4. **Dark mode**: All surfaces adjust, no contrast failures
5. **DSH rc.2 E2E**: Route → Study → Check → Evidence (if Host API available)

### Screenshots
- Study: 1440px light, 900px light, 400px light, 1440px dark
- Course: 1440px light (expanded module), 900px light, 400px light
- Quiz: 1440px with/without hint, mobile with tutor button
- Scene: 1440px matrix stage, 900px collapsed, 400px modal

---

## Git & Release

**Branch**: Continue on `feat/v1.2.0-workspace-redesign`  
**Commits**: One per major component (Study, Course, Components)  
**Tests**: Run suite after each commit  
**Screenshots**: Capture after Phase 2 complete  
**Merge**: Deferred until user approval of final implementation  

---

## Success Criteria

✓ Interactive Study looks and behaves like Direction C (visual + interaction)  
✓ Preserves all Runtime functionality (no test failures)  
✓ Preserves learner control (no auto-advance, no invented evidence)  
✓ Passes typecheck, build, unit tests (769/769), browser tests (31/31)  
✓ Responsive and readable at 1440px, 900px, 400px  
✓ Dark mode functional with proper contrast  
✓ Ready for DSH rc.2 E2E validation (Phase 4)

---

## Next Step

**Phase 2 begins**: Interactive Study implementation.
1. Implement study-v2 header + rail layout
2. Implement study-rail.tsx step navigator
3. Implement study-nav-footer.tsx navigation
4. Implement diagnostic-check.tsx quiz component
5. Update study-v2-styles.ts for Direction C visual treatment
6. Run tests → verify ≥769/769 pass, 31/31 pass
7. Capture screenshots

No confirmation needed. Proceeding directly.
