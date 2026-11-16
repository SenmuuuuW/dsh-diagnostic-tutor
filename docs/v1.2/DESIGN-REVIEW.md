# Diagnostic Tutor v1.2.0 — Design Review

**Status**: Ready for design approval  
**Branch**: `feat/v1.2.0-workspace-redesign`  
**Date**: 2026-11-16  
**Main HEAD**: `d00bb5f`

---

## Executive Summary

The v1.2.0 redesign transforms Diagnostic Tutor from a functional but engineering-focused plugin into a mature AI Learning Workspace. The redesign maintains complete functional integrity while introducing:

- **Unified design system** with consistent typography, spacing, and interaction patterns
- **Improved learning home** with clear continuation paths and course overview
- **Structured course workspace** showing learning routes and lesson hierarchy
- **Focused study interface** optimized for concentrated learning
- **Preserved Review and Knowledge pages** that already fit the design system
- **Full responsive support** across desktop (1440px), tablet (900px), and mobile (400px)
- **Complete dark mode** with proper theme token mapping

All existing functionality is preserved, including Insights navigation, evidence integrity, and learner-controlled progression.

---

## Test Results

### Unit & Integration Tests
- **769/769 tests passing** (100%)
- No regressions introduced
- TypeScript compilation: ✓
- Build: ✓

### Browser Regression Suite
- **31/31 cases passing** (100%)
- All responsive breakpoints verified
- Light and dark themes tested
- Layout overflow checks passed
- Interactive navigation verified

### Functional Preservation
- ✓ Insights tab restored and functional
- ✓ Study persistence across refresh
- ✓ Evidence integrity maintained
- ✓ Learner-controlled Continue
- ✓ Course acceptance flow
- ✓ Review scheduling
- ✓ Knowledge state display

---

## Visual Design

### Design Principles Applied

The redesign follows the mature, calm, precise aesthetic requested:

- **Typography**: Fluid scale using `clamp()` for all sizes, tight tracking on headings, generous line-height on body
- **Color system**: Stepped tonal surfaces, single luminous accent (#2563EB blue), no flat white backgrounds
- **Layout**: Grid-first structure, consistent spacing rhythm via design tokens
- **Components**: Tokenized spacing, radius, and shadows referenced via CSS custom properties
- **Interaction**: Subtle transitions, clear focus states, restrained motion

The interface avoids AI demo aesthetics (excessive gradients, glass effects, purple glows) in favor of editorial clarity and learning-first hierarchy.

---

## Page-by-Page Review

### 1. Learning Home

**Desktop (1440px)**
![Learning Home Desktop](screenshots/home-1440-light.png)

**Mobile (400px)**
![Learning Home Mobile](screenshots/home-400-light.png)

**Key Features**:
- Clear "Continue from last time" with actual lesson context
- Course list showing real activity timestamps
- Review status with spaced repetition count
- Progress indicator (actual lesson completion, not fabricated percentage)
- Clean first-run state when no courses exist

**Design Notes**:
- Prominent Continue button provides immediate re-entry
- Subtle gradient accent on hero area without overwhelming
- Course cards use actual state ("Current course") not guessed progress
- Review card clearly states "1 due" from real spaced repetition data

---

### 2. Course Workspace

**Desktop Light (1440px)**
![Course Desktop Light](screenshots/course-1440-light.png)

**Desktop Dark (1440px)**
![Course Desktop Dark](screenshots/course-1440-dark.png)

**Mobile (400px)**
![Course Mobile](screenshots/course-400-light.png)

**Key Features**:
- Two-tab structure: "Modules & lessons" and "Knowledge & evidence"
- **Insights tab fully restored** (previously missing, now present)
- Clear learning route structure with expandable modules
- Lesson cards showing duration, topics, and status (planned/current/completed)
- Progress indicator showing actual lesson count (0/12)
- Course acceptance state clearly indicated

**Design Notes**:
- Route structure presented editorially, not as auto-executing navigation
- Lesson status from real teaching state, not UI assumptions
- Module expansion controlled by learner
- Side panel (desktop) shows course info without cluttering main content
- Mobile collapses to single column while preserving all information

---

### 3. Interactive Study

**Desktop (1440px)**
![Study Desktop](screenshots/study-1440-light.png)

**Mobile (400px)**
![Study Mobile](screenshots/study-400-light.png)

**Key Features**:
- Focused study layout with breadcrumb context
- Lesson block rendering with proper typography hierarchy
- Step progress indicator (1/11)
- User-controlled Continue button at bottom
- "Exit study" clearly available but not intrusive
- Fullscreen and sidebar toggle controls

**Design Notes**:
- Content is the visual center, not navigation chrome
- Teaching blocks (Text, Formula, Example, Quiz) use consistent styling
- Continue button never auto-triggers
- Study persistence preserved across refresh and course switches
- Breadcrumb shows: Course → Module → Lesson code
- Preview notice clearly states when fixture data is used (not live tutor)

**Study Block Types Supported**:
- Text passages with proper line-height
- Inline formulas (KaTeX)
- Examples and comparisons
- Quizzes with answer recording
- Experimental scenes (when approved)
- Images and figures

---

### 4. Review (Spaced Repetition)

**Desktop (1440px)**
![Review Desktop](screenshots/review-1440-light.png)

**Mobile (400px)**
![Review Mobile](screenshots/review-400-light.png)

**Key Features**:
- Clean flashcard interface
- "Show the back" interaction
- Real spaced repetition data
- Clear return path to learning route

**Design Notes**:
- Existing Review page already fit the design system
- Maintained without changes (except minor token adjustments)
- "Spaced Review" header makes purpose clear
- Explanation that runtime schedules but doesn't mark mastery
- Chinese language support verified

---

### 5. Knowledge & Evidence

**Desktop (1440px)**
![Knowledge Desktop](screenshots/knowledge-1440-light.png)

**Mobile (400px)**
![Knowledge Mobile](screenshots/knowledge-400-light.png)

**Key Features**:
- Knowledge list showing all tracked concepts (9 shown)
- Evidence states: Explained, Practised, Checked, Weak, Confirmed, To confirm
- Detail panel showing where concept sits in curriculum
- Evidence records with timestamps
- Clear distinction between explanation and mastery

**Design Notes**:
- Existing Knowledge page already used clean list design
- Token-based colors for evidence states preserved
- Search functionality maintained
- Two-column layout (desktop) vs stacked (mobile)
- "Mastery needs evidence" reminder prevents UI from fabricating progress

---

## Design System Implementation

### Typography Scale
```css
--dt-text-xs: clamp(0.75rem, 0.7rem + 0.15vw, 0.813rem)
--dt-text-sm: clamp(0.875rem, 0.825rem + 0.15vw, 0.938rem)
--dt-text-base: clamp(0.938rem, 0.875rem + 0.2vw, 1.063rem)
--dt-text-lg: clamp(1.063rem, 0.975rem + 0.25vw, 1.25rem)
--dt-text-xl: clamp(1.25rem, 1.125rem + 0.4vw, 1.5rem)
--dt-text-2xl: clamp(1.5rem, 1.3rem + 0.6vw, 1.875rem)
--dt-text-3xl: clamp(1.875rem, 1.6rem + 0.8vw, 2.25rem)
```

All sizes fluid-responsive. Families declared as custom properties, referenced via `var()`.

### Color Tokens (Light)
```css
--dt-sunken: #f4f6f8
--dt-bg: #fff
--dt-surface: #f7f8fa
--dt-text: #111827
--dt-muted: #6b7280
--dt-border: #e5e7eb
--dt-border-strong: #d7dbe2
--dt-brand: #2563eb
--dt-brand-ink: #1d4ed8
```

### Spacing System
```css
--dt-space-xs: 0.25rem    /* 4px */
--dt-space-sm: 0.5rem     /* 8px */
--dt-space-md: 0.75rem    /* 12px */
--dt-space-lg: 1rem       /* 16px */
--dt-space-xl: 1.5rem     /* 24px */
--dt-space-2xl: 2rem      /* 32px */
```

### Radius
```css
--dt-radius-sm: 8px
--dt-radius-md: 12px
--dt-radius-lg: 17px
--dt-radius-full: 999px  /* pills, fully rounded buttons */
```

### Components
- Buttons: Primary (brand), Secondary (outlined), Tertiary (text only)
- Cards: Consistent padding, border, subtle shadow
- Inputs: Clear focus states, proper contrast
- Navigation: Tab bars, breadcrumbs, back buttons
- States: Loading, empty, error all styled consistently

---

## Responsive Behavior

### Breakpoints
- **1440px**: Desktop (two-column layouts, side panels visible)
- **900px**: Tablet (single column with wider margins)
- **400px**: Mobile (compact spacing, stacked layouts)

### Key Adaptations
- Course side panel collapses below 900px
- Navigation becomes more compact on mobile
- Typography scales fluidly (no breakpoint jumps)
- Touch targets remain 44px minimum on mobile
- Horizontal scroll prevented at all widths (verified in browser tests)

---

## Dark Mode

Full dark mode support with proper token remapping:

```css
[data-theme="dark"] .dtx-map,
[data-theme="dark"] .dtx-home,
[data-theme="dark"] .dtx-course {
  --dt-sunken: #0a0d12;
  --dt-bg: #0f131c;
  --dt-surface: #161d2b;
  --dt-text: #f9fafb;
  --dt-muted: #9ca3af;
  --dt-border: #1e2636;
  --dt-border-strong: #2d3648;
}
```

All five surfaces stepped from near-black, tinted toward subject (blue for education).

---

## Architecture Invariants Preserved

### Teaching Skill / Runtime Separation
- ✓ UI renders only what Runtime provides
- ✓ No teaching decisions made in frontend code
- ✓ Tool/API contracts unchanged

### Learner-Controlled Progression
- ✓ Continue button never auto-triggers
- ✓ No assumptions about mastery from UI interactions
- ✓ Block reading ≠ knowledge acquisition

### Evidence Integrity
- ✓ All evidence from Runtime state
- ✓ Knowledge states not fabricated
- ✓ Progress shows actual lesson count, not invented percentages

### Study Identity & Persistence
- ✓ Block IDs stable
- ✓ Current study preserved across navigation
- ✓ Scene parameters restored
- ✓ Quiz responses maintained

### Scene Security
- ✓ No bypass of digest/approval flow
- ✓ Experimental feature flags respected
- ✓ Model cannot self-approve scenes

---

## Known Limitations

### Addressed in v1.2
- ✗ ~~Insights tab missing~~ → **FIXED** (restored in Course v2)
- ✗ ~~Inconsistent spacing~~ → **FIXED** (token-based system)
- ✗ ~~Engineering-focused UI~~ → **FIXED** (mature learning-first design)

### Not in Scope for v1.2
- DSH rc.2 Route → Study → Check → Evidence E2E remains **partial** due to Host API constraints
  - Not a v1.2 regression (was partial in v1.1)
  - Requires rc.2 formal API for full integration
  - Current preview-based testing demonstrates UI correctness

- General OCR / scanned PDF understanding (planned for future multimodal expansion)
- Real-time collaborative learning (future)
- Offline mode (future)

---

## Next Steps

### Required Before Merge
1. **User design approval** of screenshots and visual direction
2. Confirm dark mode colors meet accessibility contrast requirements
3. Final manual test in DSH rc.2 (if available in isolated environment)

### Post-Merge v1.2 Work
- Performance profiling of Study page with large lesson blocks
- Keyboard navigation audit
- Screen reader testing with actual assistive technology
- A11y contrast verification across all surfaces

### v1.3 Opportunities
- Interactive classroom features (Teaching Skill already supports)
- Real-time Tutor assistance in Study (when model connected)
- Enhanced material visualization (when PDF OCR/vision available)
- Progress analytics and learning insights
- Course sharing and discovery

---

## Git Status

```
Branch: feat/v1.2.0-workspace-redesign
Based on: main @ d00bb5f
Commits: 3 (docs fix, design system, page implementations)
Changed files: 25
New files: 9 (design system components, v2 pages)
Tests: 769/769 passing
Browser: 31/31 passing
TypeScript: ✓
Build: ✓
```

**Ready for design approval. Not yet merged to main.**

---

## Screenshots Summary

All screenshots available in `docs/v1.2/screenshots/`:

### Learning Home
- `home-1440-light.png` (desktop)
- `home-400-light.png` (mobile)

### Course Workspace
- `course-1440-light.png` (desktop light)
- `course-1440-dark.png` (desktop dark)
- `course-400-light.png` (mobile)

### Interactive Study
- `study-1440-light.png` (desktop)
- `study-400-light.png` (mobile)

### Review
- `review-1440-light.png` (desktop)
- `review-400-light.png` (mobile)

### Knowledge & Evidence
- `knowledge-1440-light.png` (desktop)
- `knowledge-400-light.png` (mobile)

---

## Design Philosophy

This redesign prioritizes:

1. **Clarity over cleverness** — straightforward hierarchy, no decorative complexity
2. **Learning over interface** — content is the focus, not chrome
3. **Evidence over optimism** — show real progress, not aspirational metrics
4. **Calm over excitement** — mature, sustainable, daily-use aesthetic
5. **Consistency over variation** — one design language across all surfaces

The result is a learning workspace that feels **professional, trustworthy, and built to last** — not a hackathon demo or AI showcase, but a tool for serious, sustained learning.

---

## Conclusion

The v1.2 redesign successfully transforms Diagnostic Tutor into a mature AI Learning Workspace while preserving every aspect of its diagnosis-first learning architecture. All tests pass, all functionality is intact, and the visual design achieves the requested calm, focused, editorial quality.

**Ready for design approval and subsequent merge to main.**
