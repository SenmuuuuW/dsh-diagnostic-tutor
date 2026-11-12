# UI Audit Report - v1.2 Workspace Redesign

**Date**: 2026-11-12  
**Baseline**: v1.1.0 (commit d00bb5f)  
**Branch**: feat/v1.2.0-workspace-redesign

## Current Architecture

### Client Files Overview
- **42 client files** totaling ~12,500 lines
- Built with React, TypeScript
- Uses DSH slot-based plugin architecture
- Custom CSS with design tokens
- No UI framework dependencies (intentional)

### Current Surfaces

#### 1. Learning Home (`home.tsx`)
**Current State**: Functional but cluttered
- Date header + subtitle
- "Continue Learning" primary card
- Exam/deadline info box
- Tasks list (max 3)
- Review count card
- Course list (max 4)
- Progress facts

**Issues**:
- Information hierarchy unclear
- Too many competing visual elements
- Course cards lack clear state
- Empty states not prominent enough
- Mobile layout not verified

#### 2. Learning Map Panel (`map-panel.tsx`)
**Current State**: Multi-tab navigation
- Tabs: Home | Course | Knowledge | Review | Insights
- Library list with project cards
- Status pills (accepted/active/legacy)
- Project icons (planet/graph/book)

**Issues**:
- Tab switching can be disorienting
- Context not preserved between tabs
- Knowledge view is engineering-focused
- No clear "continue" entry point from library

#### 3. Course Setup (`course-setup.tsx`)
**Current State**: Three-stage flow
- Goal → Diagnosis → Course Preview
- Form-heavy interface
- Material upload section
- Step progress indicator

**Issues**:
- Feels like a form, not a learning experience
- Stages not visually distinct
- Waiting states unclear
- Material section disconnected from goal

#### 4. Study (`tab.tsx`, `blocks.tsx`)
**Current State**: Docked right sidebar tab
- One block at a time
- Continue button (learner-controlled)
- Scene player support
- Quiz/Check blocks
- Handoff cards
- Next step recommendations

**Issues**:
- Cramped in narrow sidebar
- Limited space for interactive content
- Scene controls basic
- Reading experience not optimized
- No clear lesson progress indicator
- Course context hidden while studying

#### 5. Review (`review-panel.jsx`)
**Current State**: Flashcard-style interface
- Due count
- Card rendering
- Grade buttons
- Undo support

**Issues**:
- Minimal context about why reviewing
- No link back to lesson
- Progress not visualized

#### 6. Knowledge/Evidence (`insights-panel.jsx`)
**Current State**: Data table view
- Node states
- Evidence records
- Evidence kind labels
- State explanations

**Issues**:
- Very engineering-focused
- Overwhelming for learners
- No narrative or explanation
- Feels like debugging tool, not learning insight

### Design System Audit

#### Current Tokens (from `styles.ts`)
```
--dt-bg, --dt-surface, --dt-sunken
--dt-border, --dt-border-strong
--dt-text, --dt-muted
--dt-accent, --dt-on-accent, --dt-accent-line
--dt-brand, --dt-brand-ink, --dt-brand-soft, --dt-brand-line
--dt-good, --dt-warn, --dt-stop
--dt-st-* (7 state colors)
--dt-radius: 10px
```

**Strengths**:
- Proper light/dark theme support
- DSH design system integration
- Accessible state color palette (5:1+ contrast)
- Semantic naming

**Issues**:
- No typography scale defined
- Limited spacing tokens
- Button styles scattered
- Card patterns inconsistent
- No component library

#### Current Visual Style
- **Colors**: DeepSeek blue brand (#4d6bfe / #6a84ff)
- **Radius**: 10px uniform
- **Typography**: Base 13px, line-height 1.6
- **State palette**: 7 distinct colors (unconfirmed → confirmed)

**Overall aesthetic**: Clean, functional, but lacks polish. Feels like developer tool.

### Layout Constraints (DSH rc.2)

From existing code analysis:
- Main panel: `main` slot (keyed)
- Right sidebar: `sidebar.right` tab
- Left sidebar: `sidebar.panellist` icon + panel
- No arbitrary fullscreen API
- Slot-based architecture (must register via `ctx.slots.inject`)

**Known limitations**:
- Cannot modify host DOM directly
- Limited control over main column width
- Right sidebar tab is narrow (~320-400px typical)
- No native three-column layouts

### Navigation Architecture

Current flow:
1. Learning Map (main panel) - library/course/knowledge tabs
2. Study (right sidebar tab) - lesson content
3. Chat stays in main column alongside teaching

**Issues**:
- Two separate navigation hierarchies (main tabs + sidebar)
- No persistent course context while studying
- Back navigation unclear
- Current location in course not always visible

## Critical UX Problems

### 1. **Lost in Context**
Users studying a lesson lose sight of:
- Which course they're in
- Where they are in the route
- What comes next
- Why they're learning this

### 2. **Cramped Study Experience**
Right sidebar tab is too narrow for:
- Complex interactive scenes
- Multi-column comparisons
- Substantial reading passages
- Rich quiz interfaces

### 3. **Fragmented Knowledge View**
Evidence/insights feel like:
- Admin panel, not learner dashboard
- Disconnected from actual lessons
- Hard to understand without technical knowledge

### 4. **Unclear Continuation**
Hard to answer:
- "What should I do next?"
- "Where did I leave off?"
- "Am I making progress?"

### 5. **Engineering Aesthetic**
Overall vibe is:
- Technical dashboard
- Developer tool
- Proof of concept
- Not mature learning product

## Opportunities for v1.2

### High-Impact Changes

1. **Unified Study Workspace**
   - Make Study the primary surface, not a sidebar
   - Preserve course context while learning
   - Create focused reading environment
   - Support rich interaction

2. **Clear Learning Home**
   - Single "Continue" action
   - Course progress visible
   - Clear empty states
   - Quick course switching

3. **Integrated Course View**
   - Route visualization
   - Current position marker
   - Knowledge state overview
   - Direct lesson access

4. **Human-Centered Evidence**
   - Explain progress in learner terms
   - Show growth, not debug states
   - Link evidence back to lessons
   - Recommend review naturally

5. **Design System**
   - Typography scale
   - Spacing system
   - Component patterns
   - Consistent interactions

### What Must Not Change

Per INVARIANTS.md:
- Learner-controlled Continue
- No auto-advance or auto-mastery
- Evidence integrity (no UI-generated mastery)
- Block ID stability across appends
- Scene approval security
- Teaching Skill / Runtime separation

## Next Steps

1. Fix remaining documentation (DONE: test count, branch references)
2. Define complete design system
3. Redesign Learning Home
4. Redesign Course Workspace
5. Redesign Interactive Study (key challenge: DSH layout constraints)
6. Redesign Review & Knowledge
7. Verify responsive behavior
8. Test in real DSH rc.2

## Screenshots Needed

Before implementing, capture:
- [ ] Home page (empty + populated)
- [ ] Library view
- [ ] Course setup stages
- [ ] Study interface (text/formula/scene/quiz blocks)
- [ ] Review interface
- [ ] Knowledge/Evidence view
- [ ] Mobile/narrow layouts

*This is a working document. Will be updated as redesign progresses.*
