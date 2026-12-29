// @vitest-environment jsdom
import { StrictMode } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import App from '../src/App'
import { generateWorld } from '../src/engine/world'
import { createProgress, progressKey } from '../src/lib/progress'

const challenge = '/?v=1&level=second_clue&seed=26'
const attempt = () => ({ world: generateWorld('second_clue', 26) })
const app = <StrictMode><App /></StrictMode>

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  localStorage.removeItem(progressKey)
  window.history.replaceState(null, '', '/')
})

function click(...names: string[]) {
  for (const name of names) fireEvent.click(screen.getByText(name))
}

function openChallenge() {
  window.history.replaceState(null, '', challenge)
  return render(app)
}

it('saves only a completed attempt once, with minimal versioned game data', () => {
  const ui = openChallenge()
  click('Buy clue 1 · 3 points')
  expect(localStorage.getItem(progressKey)).toBeNull()
  const pick = screen.getByText('Choose A')
  fireEvent.click(pick)
  fireEvent.click(pick)
  ui.rerender(<StrictMode><App /></StrictMode>)
  click('Compare both markets and strategies', 'Close parallel replay')
  expect(JSON.parse(localStorage.getItem(progressKey)!)).toEqual({
    schema: 1,
    entries: [{ level: 'second_clue', seed: 26, version: 1, net: -3, practice: false, replay: false }],
  })
})

it('keeps the first score across replay, refresh, a better repeat and another replay', () => {
  const ui = openChallenge()
  click('Buy clue 1 · 3 points', 'Choose A', 'Replay this round', 'Choose B')
  ui.unmount()
  const fresh = openChallenge()
  expect(screen.getByText('489 buys · 511 sells')).toBeTruthy()
  expect(screen.getByText('Fees paid · 0 points')).toBeTruthy()
  expect(screen.getByRole('main').textContent).not.toMatch(/Your progress|Net score|Final value ·|First attempt|Optimal/i)
  click('Buy clue 1 · 3 points', 'Choose B', 'Replay this round', 'Choose A', 'Back to start')
  fresh.unmount()
  render(app)
  expect(screen.getByText('Levels completed · 1 of 4')).toBeTruthy()
  expect(screen.getByText('First attempts · 1 · -3 net points')).toBeTruthy()
  click('Completion history (4)')
  expect(screen.getAllByRole('row').slice(1).map(row => row.textContent)).toEqual([
    'One More ClueReplay0', 'One More ClueRepeat+57', 'One More ClueReplay+60', 'One More ClueFirst attempt-3',
  ])
})

it('keeps practice and practice replays separate even with the same seed as a scored level', () => {
  vi.spyOn(crypto, 'getRandomValues')
    .mockReturnValueOnce(new Uint32Array([0]))
    .mockReturnValueOnce(new Uint32Array([1]))
    .mockReturnValueOnce(new Uint32Array([0]))
  const ui = render(app)
  click('Start', 'Skip example', 'Market A', 'Play again', 'Market B', 'New round', 'Market A', 'Back to start')
  expect(screen.getByText('First attempts · 0 · 0 net points')).toBeTruthy()
  click('Play with clues', 'Choose A', 'Back to start')
  ui.unmount()
  const saved = createProgress().read()
  expect(saved.rows.map(row => [row.seed, row.kind, row.net])).toEqual([
    [0, 'New practice', 0], [0, 'Practice replay', -20], [1, 'New practice', -60], [0, 'First attempt', 0],
  ])
  expect(saved.completed).toEqual(['one_clue'])
})

it('ignores duplicate saves and reads the latest completions from another tab', () => {
  const a = createProgress()
  const b = createProgress()
  const round = attempt()
  b.read()
  a.record(round, 0, false)
  a.record(round, 0, false)
  b.record(attempt(), 60, false)
  a.record({ world: generateWorld('one_clue', 26) }, 0, false)
  expect(b.read()).toMatchObject({ firstAttempts: 2, firstNet: 0, completed: ['second_clue', 'one_clue'] })
  expect(b.read().rows.map(row => row.kind)).toEqual(['First attempt', 'Repeat', 'First attempt'])
})

it('cancels or clears just this game, then allows a fresh first score', () => {
  localStorage.setItem('unrelated', 'untouched')
  const ui = openChallenge()
  click('Choose A', 'Back to start', 'Clear progress', 'Cancel')
  expect(screen.getByText('Completion history (1)')).toBeTruthy()
  click('Clear progress', 'Delete history')
  expect(screen.getByText('Levels completed · 0 of 4')).toBeTruthy()
  expect(localStorage.getItem(progressKey)).toBeNull()
  expect(localStorage.getItem('unrelated')).toBe('untouched')
  localStorage.removeItem('unrelated')
  ui.unmount()
  openChallenge()
  click('Choose B', 'Back to start')
  expect(screen.getByText('First attempts · 1 · +60 net points')).toBeTruthy()
})

const entry = { version: 1, level: 'second_clue', seed: 26, practice: false, replay: false, net: -3 }
it.each([
  '{broken', 'null', '{"schema":2,"entries":[]}', '{"schema":1,"entries":{}}',
  ...[null, { ...entry, seed: -1 }, { ...entry, level: 'constructor' }, { ...entry, net: 'oops' },
    { ...entry, version: 2 }, { ...entry, replay: 0 }].map(row => JSON.stringify({ schema: 1, entries: [row] })),
])('leaves unreadable data intact and lets the player reset it (%#)', raw => {
  localStorage.setItem(progressKey, raw)
  openChallenge()
  click('Choose A', 'Back to start')
  expect(screen.getByRole('status').textContent).toMatch(/temporary/)
  expect(localStorage.getItem(progressKey)).toBe(raw)
  click('Clear progress', 'Delete history', 'Play with clues', 'Choose B')
  expect(createProgress().read().firstAttempts).toBe(1)
})

it('plays with denied storage, keeps session history and reports a blocked reset', () => {
  vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => { throw new DOMException('Denied', 'SecurityError') })
  openChallenge()
  click('Choose A', 'Replay this round', 'Choose B', 'Back to start')
  expect(screen.getByText('Completion history (2)')).toBeTruthy()
  expect(screen.getByRole('status').textContent).toMatch(/temporary/)
  click('Clear progress', 'Delete history')
  expect(screen.getByRole('status').textContent).toMatch(/blocked removal/)
  expect(screen.queryByText(/Completion history/)).toBeNull()
})

it('preserves earlier scores if a private tab or full quota rejects writes', () => {
  createProgress().record(attempt(), -3, false)
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new DOMException('Full', 'QuotaExceededError') })
  openChallenge()
  click('Choose B', 'Back to start')
  expect(screen.getByText('First attempts · 1 · -3 net points')).toBeTruthy()
  expect(screen.getByText('Completion history (2)')).toBeTruthy()
  expect(screen.getByRole('status').textContent).toMatch(/temporary/)
  expect(createProgress().read().rows).toHaveLength(1)
})
