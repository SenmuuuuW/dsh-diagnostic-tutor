/**
 * ML 1.2 Interactive Matrix Stage — a SceneSpec PROPOSAL.
 *
 * It lives under research/ and must stay out of the approved registry until a
 * human approves it through scripts/scene-candidate-review.mjs. These tests
 * check the math and the mismatch behaviour, and that nothing self-approved it.
 */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

import { APPROVED_SCENES, isApprovedScene } from '../src/scene/approved.js'
import { checkSceneGate } from '../src/scene/approval.js'
import { evaluateNumeric, validateSceneSpec } from '../src/scene/spec.js'
import { visualLintScene } from '../src/scene/visual-lint.js'

const doc = JSON.parse(readFileSync(join(process.cwd(), 'research/dynamic-lesson-engine/proposals/ml-1-2-matrix-stage.json'), 'utf8'))
const X = [[2, 1, 3], [1, 0, 2], [0, 2, 1], [3, 1, 0]]
const primitive = (id: string) => {
  const found = doc.spec.primitives.find((entry: { id: string }) => entry.id === id)
  expect(found, id).toBeDefined()
  return found
}
const vars = (w: [number, number, number], extra: Record<string, number> = {}) => ({ w1: w[0], w2: w[1], w3: w[2], row: 1, wlen: 3, t: 0, duration: 1, ...extra })

describe('ML 1.2 matrix stage proposal', () => {
  it('is a valid SceneSpec with no visual-lint errors', () => {
    const result = validateSceneSpec(structuredClone(doc.spec))
    expect(result.ok).toBe(true)
    expect(visualLintScene(structuredClone(doc.spec)).ok).toBe(true)
  })

  it('is not approved: not in the code registry and blocked by the scene gate', () => {
    expect(doc.status).toBe('proposal-not-approved')
    expect(APPROVED_SCENES.map((scene) => scene.id)).not.toContain(doc.id)
    expect(isApprovedScene(doc.spec, doc.fallback)).toBe(false)
    const gate = checkSceneGate({ spec: doc.spec, fallback: doc.fallback }, true)
    expect(gate.valid).toBe(true)
    expect(gate.approved).toBe(false)
  })

  it('exposes all three weights, a row selector and a length-of-w control', () => {
    const ids = doc.spec.controls.map((control: { propertyId: string }) => control.propertyId)
    expect(ids).toEqual(['w1', 'w2', 'w3', 'row', 'wlen'])
  })

  it('draws each prediction bar as |row_i · w|, i.e. real matrix-vector multiplication', () => {
    const cases: [number, number, number][] = [[0.5, -1, 2], [1, 1, 1], [-2, 0.3, -0.7], [0, 0, 0]]
    for (const w of cases) {
      X.forEach((row, i) => {
        const expected = row[0]! * w[0] + row[1]! * w[1] + row[2]! * w[2]
        const bar = primitive(`y-bar-${i}`)
        expect(evaluateNumeric(bar.width, vars(w))).toBeCloseTo(Math.abs(expected) * 9 + 0.5, 6)
        // Negative predictions extend left of the axis at x = 660.
        expect(evaluateNumeric(bar.x, vars(w))).toBeCloseTo(660 + Math.min(0, expected) * 9, 6)
      })
    }
    // The worked example from the lesson: row 1 with w = [0.5, -1, 2] is 6.
    expect(evaluateNumeric(primitive('y-bar-0').width, vars([0.5, -1, 2]))).toBeCloseTo(6 * 9 + 0.5, 6)
  })

  it('shows outputs only when len(w) = 3 and shows the mismatch warning otherwise', () => {
    for (const wlen of [2, 3, 4]) {
      const v = vars([0.5, -1, 2], { wlen })
      const outputs = evaluateNumeric(primitive('y-bar-0').opacity, v)
      const warning = evaluateNumeric(primitive('mismatch-1').opacity, v)
      if (wlen === 3) { expect(outputs).toBe(1); expect(warning).toBe(0) }
      else { expect(outputs).toBe(0); expect(warning).toBe(1) }
    }
    expect(evaluateNumeric(primitive('w-bar-2').opacity, vars([1, 1, 1], { wlen: 2 }))).toBe(0)
    expect(evaluateNumeric(primitive('w-bar-3').opacity, vars([1, 1, 1], { wlen: 4 }))).toBe(1)
  })

  it('moves the row highlight with the row control', () => {
    for (const row of [1, 2, 3, 4]) {
      expect(evaluateNumeric(primitive('row-highlight').y, vars([0, 0, 0], { row }))).toBe(86 + (row - 1) * 44)
    }
  })
})
