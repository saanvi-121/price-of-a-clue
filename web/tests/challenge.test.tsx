// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import App from '../src/App'
import { generateWorld, type Level } from '../src/engine/world'
import { challengeLink, parseChallenge } from '../src/lib/challenge'
import examples from './data/rounds.json'

const query = '?v=1&level=second_clue&seed=26'
const link = window.location.origin + '/' + query

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  window.history.replaceState(null, '', '/')
})

function openRound(search = query) {
  window.history.replaceState(null, '', '/' + search)
  return render(<App />)
}

function click(text: string) {
  fireEvent.click(screen.getByText(text))
}

it.each(examples)('recreates the full $level world for seed $seed', example => {
  const world = generateWorld(example.level as Level, example.seed)
  const url = challengeLink('https://example.org:8443', world)
  expect(url).toBe(`https://example.org:8443/?v=1&level=${example.level}&seed=${example.seed}`)
  const parsed = parseChallenge(new URL(url).search)
  if (!parsed || parsed === 'invalid' || parsed.level === 'spread') throw Error('Invalid invitation')
  const fresh = generateWorld(parsed.level, parsed.seed)
  expect(fresh).toStrictEqual(world)
  expect(fresh.history.slice(0, example.clues.length)).toEqual(example.clues)
  expect(fresh.history.filter(order => order.side === 'buy')).toHaveLength(example.buys)
  for (const market of ['A', 'B'] as const) {
    const trades = market === 'A' ? fresh.a : fresh.b
    expect(trades.map(t => t.dealer > 0 ? 'W' : 'L').join('')).toBe(example[market])
  }
})

it.each([
  'v=1&level=spread&seed=1', 'v=2&level=spread&seed=01', 'v=2&level=spread&seed=0&paid=1',
  'v=2&level=unlock&seed=0', 'v=01&level=unlock&seed=0', 'level=unlock&seed=0',
  'v=1&seed=0', 'v=1&level=unlock', 'v=1&level=other&seed=0', 'v=1&level=constructor&seed=0',
  'v=1&level=unlock&seed=0&score=12', 'v=1&v=1&level=unlock&seed=0',
  'v=1&level=unlock&level=unlock&seed=0', 'v=1&level=unlock&seed=0&seed=1',
  'v=1&level=unlock&%73eed=1&seed=1', 'v=1&v=1&seed=0',
  ...['', '-1', '-0', '+2', '%2B2', '01', '00', '1.0', '2.5', '1e2', '0x10', 'NaN',
    '1%20', '1%0A', '4294967296', '99999999999999999'].map(seed => 'v=1&level=unlock&seed=' + seed),
])('rejects malformed challenge %s', search => {
  expect(parseChallenge('?' + search)).toBe('invalid')
})

it('recovers to clean home from a bad link', () => {
  openRound(query + '&seed=0')
  expect(screen.getByText(/couldn’t open/)).toBeTruthy()
  expect(screen.queryByText('Choose A')).toBeNull()
  click('Back to start')
  expect(window.location.search).toBe('')
  expect(screen.getByText('Choose a level')).toBeTruthy()
})

it('accepts zero and leaves the old challenge behind when advancing', () => {
  openRound('?seed=0&level=second_clue&v=1')
  expect(screen.getByText('491 buys · 509 sells')).toBeTruthy()
  click('Choose B')
  click('Next level · The Unlock')
  expect(window.location.search).toBe('')
  expect(screen.getByDisplayValue(/\?v=1&level=unlock&seed=\d+$/)).toBeTruthy()
})

it('shares only by click, keeps results separate and reopens unplayed', () => {
  const share = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal('navigator', { share })
  const app = openRound()
  expect(screen.queryByText('Share my result')).toBeNull()
  click('Challenge a friend')
  expect(share).not.toHaveBeenCalled()
  click('Share challenge')
  click('Buy clue 1 · 3 points')
  click('Choose A')
  click('Share challenge')
  click('Share my result')
  click('Share result')
  expect(share.mock.calls).toEqual([[{ url: link }], [{ url: link }],
    [{ text: 'The Price of a Clue · One More Clue · -3 net points' }]])
  app.unmount()
  render(<App />)
  expect(screen.getByText('489 buys · 511 sells')).toBeTruthy()
  expect(screen.getByText('Fees paid · 0 points')).toBeTruthy()
  expect(screen.queryByText(/Final value|Net score/)).toBeNull()
  click('Back to start')
  expect(window.location.search).toBe('')
})

it('copies just the link without native sharing', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal('navigator', { clipboard: { writeText } })
  openRound()
  click('Challenge a friend')
  expect(screen.queryByText('Share challenge')).toBeNull()
  click('Copy link')
  expect(await screen.findByText('Link copied.')).toBeTruthy()
  expect(writeText.mock.calls).toEqual([[link]])
})

it('leaves selectable text when sharing and clipboard access fail', async () => {
  const share = vi.fn().mockRejectedValue(new Error('blocked'))
  vi.stubGlobal('navigator', { share })
  openRound()
  click('Challenge a friend')
  click('Share challenge')
  expect(await screen.findByText(/Sharing is unavailable/)).toBeTruthy()
  click('Copy link')
  expect(await screen.findByText(/copy it manually/)).toBeTruthy()
  const input = screen.getByDisplayValue(link) as HTMLInputElement
  expect(input.selectionStart).toBe(0)
  expect(input.selectionEnd).toBe(link.length)
})
