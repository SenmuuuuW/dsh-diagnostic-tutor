import { writeFileSync } from 'node:fs'
const X = [[2, 1, 3], [1, 0, 2], [0, 2, 1], [3, 1, 0]]
const P = []
const t = (id, x, y, text, extra = {}) => P.push({ id, type: 'text', x, y, text, fontSize: 13, fill: '#1f2937', ...extra })
const ok = 'max(0, 1 - abs(wlen - 3))'
const bad = 'min(1, abs(wlen - 3))'
t('title', 40, 36, 'Prediction = X · w  (one output per row of X)', { fontSize: 16, fill: '#111827' })
// X matrix
t('x-label', 40, 72, 'X  (4 × 3 features)', { fill: '#374151' })
P.push({ id: 'row-highlight', type: 'rect', x: 40, y: { expr: '86 + (row - 1) * 44' }, width: 190, height: 36, rx: 8, fill: '#c7d2fe', stroke: '#6366f1', strokeWidth: 1.5 })
X.forEach((r, i) => r.forEach((v, j) => t(`x-${i}-${j}`, 72 + j * 56, 110 + i * 44, String(v), { fontSize: 15, anchor: 'middle' })))
// w vector
t('w-label', 300, 72, 'w  (weights)', { fill: '#374151' })
P.push({ id: 'w-axis', type: 'line', x1: 360, y1: 86, x2: 360, y2: 262, stroke: '#9ca3af', strokeWidth: 1 })
;['w1', 'w2', 'w3'].forEach((w, j) => {
  const op = j === 2 ? { expr: 'min(1, max(0, wlen - 2))' } : 1
  t(`w-name-${j}`, 300, 110 + j * 44, `w${j + 1}`, { opacity: op })
  P.push({ id: `w-bar-${j}`, type: 'rect', x: { expr: `360 + min(0, ${w}) * 24` }, y: 96 + j * 44, width: { expr: `abs(${w}) * 24 + 0.5` }, height: 20, rx: 3, fill: '#2563eb', opacity: op })
})
t('w-name-3', 300, 242, 'w4 (extra)', { fill: '#b91c1c', opacity: { expr: 'max(0, wlen - 3)' } })
P.push({ id: 'w-bar-3', type: 'rect', x: 360, y: 228, width: 24, height: 20, rx: 3, fill: '#fca5a5', opacity: { expr: 'max(0, wlen - 3)' } })
// Outputs
t('y-label', 520, 72, 'Xw  (4 predictions)', { fill: '#374151', opacity: { expr: ok } })
P.push({ id: 'y-axis', type: 'line', x1: 660, y1: 86, x2: 660, y2: 262, stroke: '#9ca3af', strokeWidth: 1, opacity: { expr: ok } })
X.forEach((r, i) => {
  const y = r.map((v, j) => `${v} * w${j + 1}`).join(' + ')
  t(`y-name-${i}`, 520, 110 + i * 44, `row ${i + 1}`, { opacity: { expr: ok } })
  P.push({ id: `y-bar-${i}`, type: 'rect', x: { expr: `660 + min(0, ${y}) * 9` }, y: 96 + i * 44, width: { expr: `abs(${y}) * 9 + 0.5` }, height: 20, rx: 3, fill: '#059669', opacity: { expr: ok } })
})
P.push({ id: 'y-row-marker', type: 'circle', cx: 590, cy: { expr: '104 + (row - 1) * 44' }, r: 5, fill: '#6366f1', opacity: { expr: ok } })
// Shape check
t('shape-ok', 40, 296, 'Shapes agree: (4 × 3) · (3) → (4). Each output is one row of X dotted with w.', { fill: '#065f46', opacity: { expr: ok } })
P.push({ id: 'mismatch-box', type: 'rect', x: 32, y: 312, width: 816, height: 64, rx: 10, fill: '#fecaca', stroke: '#dc2626', strokeWidth: 1.5, opacity: { expr: bad } })
t('mismatch-1', 48, 338, 'Shape mismatch: X has 3 columns, but w does not have length 3.', { fill: '#991b1b', opacity: { expr: bad } })
t('mismatch-2', 48, 362, 'Xw is undefined. Repair: make w length 3 (one weight per feature).', { fill: '#991b1b', opacity: { expr: bad } })
const spec = {
  version: '0.1',
  viewport: { width: 880, height: 400, background: '#ffffff' },
  metadata: {
    title: 'Matrix-vector prediction shapes',
    subject: 'Machine Learning / linear algebra',
    objective: 'See each prediction as one row of X dotted with w, and see that Xw needs len(w) = number of columns of X.',
    learner: 'Knows vectors; unsure which matrix dimensions must agree',
    misconceptions: ['Any length of w works with X', 'Xw produces one number for the whole matrix'],
    expectedUnderstanding: ['A 4 × 3 X needs 3 weights and gives 4 predictions', 'Changing one weight changes every row that has a nonzero feature in that column'],
  },
  properties: [
    { id: 'w1', label: 'w1', min: -2, max: 2, step: 0.1, default: 0.5 },
    { id: 'w2', label: 'w2', min: -2, max: 2, step: 0.1, default: -1 },
    { id: 'w3', label: 'w3', min: -2, max: 2, step: 0.1, default: 2 },
    { id: 'row', label: 'row of X', min: 1, max: 4, step: 1, default: 1 },
    { id: 'wlen', label: 'length of w', min: 2, max: 4, step: 1, default: 3 },
  ],
  primitives: P,
  timeline: { duration: 1, tracks: [] },
  controls: [
    { id: 'w1-control', kind: 'slider', propertyId: 'w1', label: 'weight w1' },
    { id: 'w2-control', kind: 'slider', propertyId: 'w2', label: 'weight w2' },
    { id: 'w3-control', kind: 'slider', propertyId: 'w3', label: 'weight w3' },
    { id: 'row-control', kind: 'slider', propertyId: 'row', label: 'highlight row' },
    { id: 'wlen-control', kind: 'slider', propertyId: 'wlen', label: 'length of w (mismatch test)' },
  ],
  checkpoints: [],
  narration: [],
  fallback: { text: 'A 4 × 3 matrix X, a weight vector w of length 3, and four prediction bars Xw.' },
  accessibility: { alt: 'Matrix X with a highlighted row, three weight bars, four prediction bars, and a shape-mismatch warning when w has the wrong length', reducedMotion: 'static', keyboard: true },
}
const fallback = 'X is a 4 × 3 feature matrix with rows [2,1,3], [1,0,2], [0,2,1], [3,1,0]. With weights w = [0.5, -1, 2], each prediction is one row dotted with w: row 1 gives 2×0.5 + 1×(−1) + 3×2 = 6. Xw has 4 outputs. If w has 2 or 4 entries the product is undefined, because w needs one weight per column of X.'
writeFileSync(process.argv[2], JSON.stringify({ id: 'proposal-ml-1-2-matrix-stage', title: 'Matrix-vector prediction shapes (ML 1.2)', status: 'proposal-not-approved', spec, fallback }, null, 2) + '\n')
