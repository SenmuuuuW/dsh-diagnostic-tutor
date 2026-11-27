// @vitest-environment jsdom
/** Direction C Study (StudySessionV2) + DiagnosticCheck: evidence semantics are unchanged. */
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

import type { StoredBlock } from '../src/contract.js'
import type { BlockInteraction } from '../src/client/blocks.jsx'
import { resetLanguageForTests } from '../src/client/i18n.js'
import { StudySessionV2 } from '../src/client/study-v2.jsx'

const blocks: StoredBlock[] = [
  { id: 'b1', type: 'text', content: { md: 'A vector has a shape.' } } as StoredBlock,
  { id: 'b2', type: 'quiz', content: { questions: [{ id: 'q1', kind: 'mcq', prompt: 'Which shape?', options: ['(4, 3)', '(3,)'], answer: '(4, 3)' }] } } as StoredBlock,
  { id: 'b3', type: 'text', content: { md: 'After the check.' } } as StoredBlock,
]
let container: HTMLDivElement
let root: Root
beforeEach(() => {
  container = document.createElement('div')
  document.body.appendChild(container)
  root = createRoot(container)
})
afterEach(() => {
  act(() => root.unmount())
  container.remove()
  resetLanguageForTests()
})
const buttons = (label: string) => [...container.querySelectorAll<HTMLButtonElement>('button')].filter((entry) => entry.textContent?.trim() === label)
function button(label: string): HTMLButtonElement {
  const target = buttons(label)[0]
  expect(target, label).toBeDefined()
  return target!
}
function railStep(index: number): HTMLButtonElement {
  return container.querySelectorAll<HTMLButtonElement>('.dtx-study-v2-rail-wrap .dtx-study-rail-step')[index]!
}
async function mount(props: Partial<Parameters<typeof StudySessionV2>[0]> = {}) {
  await act(async () => {
    root.render(createElement(StudySessionV2, { title: 'Shapes', blocks, onExit: vi.fn(), ...props }))
    await Promise.resolve()
  })
}
const interaction = (submit: BlockInteraction['submit'], responses: BlockInteraction['responses'] = []): BlockInteraction =>
  ({ attemptId: 'a1', responses, submit })

describe('StudySessionV2 (Direction C)', () => {
  it('renders the rail, footer and one block at a time', async () => {
    await mount()
    expect(container.querySelector('.dtx-study-rail')).not.toBeNull()
    expect(container.querySelector('.dtx-study-nav-footer')).not.toBeNull()
    expect(container.textContent).toContain('A vector has a shape.')
    expect(container.textContent).not.toContain('Which shape?')
  })

  it('gates Continue on a quiz until the answer is recorded through interaction.submit', async () => {
    const submit = vi.fn(async () => {})
    await mount({ interaction: interaction(submit) })
    await act(async () => { button('Continue').click() })
    expect(container.querySelector('.dtx-diagnostic-check')).not.toBeNull()
    expect(button('Continue').disabled).toBe(true)
    expect(button('Record my answer').disabled).toBe(true)
    await act(async () => { container.querySelector<HTMLInputElement>('input[value="(3,)"]')!.click() })
    expect(submit).not.toHaveBeenCalled()
    await act(async () => { button('Record my answer').click(); await Promise.resolve() })
    expect(submit).toHaveBeenCalledTimes(1)
    expect(submit).toHaveBeenCalledWith('b2', [{ questionId: 'q1', value: '(3,)' }])
    expect(container.textContent).toContain('Answer recorded')
    expect(button('Continue').disabled).toBe(false)
  })

  it('never claims the answer is correct or incorrect, even when an answer key is stored', async () => {
    await mount({ interaction: interaction(vi.fn(async () => {})) })
    await act(async () => { button('Continue').click() })
    await act(async () => { container.querySelector<HTMLInputElement>('input[value="(3,)"]')!.click() })
    await act(async () => { button('Record my answer').click(); await Promise.resolve() })
    expect(container.textContent).not.toMatch(/correct|incorrect|wrong|score|mastered|\d+\s*%/i)
    expect(container.querySelector('[data-correct], [data-incorrect]')).toBeNull()
  })

  it('does not let the rail skip past an unanswered quiz', async () => {
    await mount({ interaction: interaction(vi.fn(async () => {})) })
    expect(railStep(2).disabled).toBe(true)
    await act(async () => { railStep(2).click() })
    expect(container.textContent).toContain('A vector has a shape.')
    await act(async () => { railStep(1).click() })
    expect(container.textContent).toContain('Which shape?')
  })

  it('keeps a submit failure visible and the gate closed', async () => {
    const submit = vi.fn(async () => { throw new Error('offline') })
    await mount({ interaction: interaction(submit) })
    await act(async () => { button('Continue').click() })
    await act(async () => { container.querySelector<HTMLInputElement>('input[value="(4, 3)"]')!.click() })
    await act(async () => { button('Record my answer').click(); await Promise.resolve() })
    expect(container.querySelector('[role="alert"]')).not.toBeNull()
    expect(button('Continue').disabled).toBe(true)
  })

  it('restores a recorded response as locked and ungated', async () => {
    const responses = [{ blockId: 'b2', kind: 'quiz', answers: [{ questionId: 'q1', value: '(4, 3)' }], submittedAt: '2026-01-01T00:00:00.000Z' }]
    await mount({
      interaction: interaction(vi.fn(async () => {}), responses),
      initialStudy: { blockId: 'b2', stepIndex: 1, scrollRatio: 0, fullscreen: false, finished: false, updatedAt: '2026-01-01T00:00:00.000Z' },
    })
    expect(container.textContent).toContain('Which shape?')
    const radio = container.querySelector<HTMLInputElement>('input[value="(4, 3)"]')!
    expect(radio.checked).toBe(true)
    expect(radio.disabled).toBe(true)
    expect(container.textContent).toContain('Answer recorded')
    expect(button('Continue').disabled).toBe(false)
    expect(railStep(2).disabled).toBe(false)
  })

  it('leaves a read-only quiz navigable when there is no interaction', async () => {
    await mount()
    await act(async () => { button('Continue').click() })
    expect(container.querySelector<HTMLInputElement>('input[value="(3,)"]')!.disabled).toBe(true)
    expect(button('Continue').disabled).toBe(false)
  })

  it('opens the mobile step sheet from the footer and navigates from it', async () => {
    await mount()
    expect(container.querySelector('.dtx-study-sheet')).toBeNull()
    await act(async () => { container.querySelector<HTMLButtonElement>('.dtx-study-nav-footer-steps')!.click() })
    const sheet = container.querySelector('.dtx-study-sheet[role="dialog"]')
    expect(sheet).not.toBeNull()
    await act(async () => { sheet!.querySelectorAll<HTMLButtonElement>('.dtx-study-rail-step')[1]!.click() })
    expect(container.querySelector('.dtx-study-sheet')).toBeNull()
    expect(container.textContent).toContain('Which shape?')
  })

  it('finishes with factual counts and reports progress, never a score', async () => {
    const onProgress = vi.fn()
    await mount({ interaction: interaction(vi.fn(async () => {})), onProgress })
    await act(async () => { button('Continue').click() })
    await act(async () => { container.querySelector<HTMLInputElement>('input[value="(4, 3)"]')!.click() })
    await act(async () => { button('Record my answer').click(); await Promise.resolve() })
    await act(async () => { button('Continue').click() })
    await act(async () => { button('Finish').click() })
    expect(container.textContent).toContain('Lesson complete')
    expect(container.textContent).toContain('1 practice answers recorded')
    expect(container.textContent).not.toMatch(/\d+\s*%|mastered|score/i)
    expect(onProgress.mock.calls.at(-1)?.[0]).toMatchObject({ blockId: 'b3', finished: true })
  })
})
