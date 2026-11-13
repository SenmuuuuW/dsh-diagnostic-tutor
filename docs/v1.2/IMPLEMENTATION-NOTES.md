# v1.2 Implementation Notes

**Status**: In progress  
**Started**: 2026-11-12

## Progress Summary

### Completed
- ✅ Documentation audit and fixes (CURRENT-STATE.md)
- ✅ Comprehensive UI audit (UI-AUDIT.md)
- ✅ Design system specification (DESIGN-SYSTEM.md)
- ✅ Extended design tokens in styles.ts
- ✅ TypeScript compilation verified
- ✅ Build passing

### In Progress
- 🔄 Learning Home redesign

### Pending
- ⏳ Course Workspace redesign
- ⏳ Interactive Study redesign
- ⏳ Review & Knowledge redesign
- ⏳ Responsive verification
- ⏳ DSH rc.2 integration testing
- ⏳ Screenshot documentation

## Design System Foundation

Successfully implemented extended tokens:

**Typography**: xs (11px) → 3xl (28px), 4 line heights, 4 weights  
**Spacing**: 1 (4px) → 16 (64px) on 4px grid  
**Colors**: Added text-light, hover-bg, focus-ring, surface-raised  
**Radius**: sm (6px) → xl (16px) + full (9999px)  
**Shadows**: sm → lg (4 levels)  
**Transitions**: fast (100ms) → slow (250ms)

All tokens maintain backward compatibility. Dark mode support preserved.

## Key Decisions

### 1. Incremental Approach
Redesigning page by page rather than wholesale rewrite to:
- Maintain working state between commits
- Test each surface independently
- Allow rollback if needed
- Verify integration progressively

### 2. Design Token Strategy
Extended tokens in styles.ts rather than replacing existing ones:
- Preserves working components
- New components use new scale
- Gradual migration possible
- Zero breaking changes

### 3. Learning Home Priority
Starting with Home because:
- First surface users see
- Relatively self-contained
- Sets visual direction
- Lower risk than Study/Course

## Constraints to Respect

### Technical
- DSH rc.2 slot-based architecture
- No global DOM modifications
- CSS injection only via plugin style element
- Right sidebar limited width (~320-400px)
- No arbitrary fullscreen API

### Design
- Learner-controlled Continue (never auto-advance)
- Evidence integrity (no UI-generated mastery)
- Block ID stability across lesson appends
- Scene approval outside UI authority
- Teaching Skill / Runtime separation

### User Experience
- Must work on narrow screens
- Keyboard navigation required
- Focus indicators mandatory
- Color contrast 5:1+ (WCAG AA)
- Reduced motion support

## Next Steps

1. **Learning Home Redesign**
   - Implement focused Continue action
   - Simplify course list
   - Clear empty states
   - Review due visibility
   - Responsive layout

2. **Course Workspace**
   - Route visualization
   - Current position clarity
   - Module/lesson hierarchy
   - Direct lesson access

3. **Interactive Study**
   - Maximize reading space within constraints
   - Preserve course context
   - Rich block rendering
   - Better scene controls

4. **Verification**
   - Browser regression (31/31)
   - Real DSH rc.2 smoke test
   - Responsive breakpoints
   - Accessibility audit
   - Screenshot comparison

## Git Strategy

Branch: `feat/v1.2.0-workspace-redesign`

Commit pattern:
- Small, focused commits
- Each surface as separate commit
- Tests pass at each commit
- Clear commit messages with Co-Authored-By

## Open Questions

1. **Study Layout**: How to maximize reading space in right sidebar?
   - Option A: Accept constraint, optimize for narrow
   - Option B: Investigate if DSH has wider panel modes
   - Option C: Request layout API expansion

2. **Course Context**: How to keep course visible while studying?
   - Collapsed header in Study tab?
   - Breadcrumb trail?
   - Quick course switcher?

3. **Knowledge View**: How to make evidence learner-friendly?
   - Plain language explanations?
   - Visual progress indicators?
   - Link to source lessons?

## Risks & Mitigation

**Risk**: Changes break existing functionality  
**Mitigation**: Incremental commits, test at each step, TypeScript safety

**Risk**: DSH host constraints limit design  
**Mitigation**: Audit in preview, test in real rc.2 early, have fallbacks

**Risk**: Design direction diverges from brief  
**Mitigation**: Reference UI-AUDIT.md principles, user feedback checkpoints

**Risk**: Performance regression with new tokens  
**Mitigation**: Minimal CSS, no expensive properties, test in browser

## Success Criteria

- All 769 tests pass
- TypeScript compiles without errors
- Build succeeds
- Browser regression maintains 31/31
- Real DSH rc.2 smoke test passes
- Visual comparison shows clear improvement
- No broken existing functionality
- Responsive layouts work 320px+
- Accessibility maintained or improved
