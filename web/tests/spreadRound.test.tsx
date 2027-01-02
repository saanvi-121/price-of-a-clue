// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import App from '../src/App'
import fixtures from './data/spread.json'

const button = (name: string) => screen.getByRole('button', { name })
const buy = 'Buy clue · 1 point'
const field = (name: string) => screen.getByText(name).nextElementSibling?.textContent

afterEach(() => {
  cleanup()
  window.history.replaceState(null, "", "/")
  vi.restoreAllMocks()
})

it.each(fixtures.flagship.rounds)('shows seed $seed $action paid=$purchased', round => {
  vi.spyOn(crypto, 'getRandomValues').mockReturnValue(new Uint32Array([round.seed]))
  render(<App />)
  fireEvent.click(button('5 · Set the Spread'))
  expect(screen.getByText('Bid 98 · Ask 102')).toBeTruthy()
  expect(screen.getByText('Bid 94 · Ask 106')).toBeTruthy()
  expect(screen.queryByText(/Final value/)).toBeNull()
  if (round.purchased) {
    const offer = button(buy)
    fireEvent.click(offer)
    fireEvent.click(offer)
    expect(screen.getByText(/Final value/).textContent).toContain(round.clue === 'W' ? 'won 12' : 'lost 8')
    expect(screen.queryByRole('button', { name: buy })).toBeNull()
  }
  const commit = button(round.action === 'sit out' ? 'Sit out' : 'Market ' + round.action)
  fireEvent.click(commit)
  fireEvent.click(commit)
  expect(field('Opportunities')).toBe('30')
  expect(field('Fills')).toBe(String(round.fills))
  expect(Number(field('Gross trading profit'))).toBe(round.gross)
  expect(field('Clue fee')).toBe(round.totalFees)
  expect(field('Net score')).toBe(`${round.gross} − ${round.totalFees} = ${round.net}`)
  expect(screen.queryByRole('button', { name: 'Sit out' })).toBeNull()
  expect(screen.getByText(/Expected points forgone/)).toBeTruthy()
  expect(screen.getByText('Challenge a friend')).toBeTruthy()
})

it('blocks a second tap on a replacement control and resets for a new round', () => {
  vi.spyOn(crypto, 'getRandomValues').mockReturnValueOnce(new Uint32Array([2]))
    .mockReturnValueOnce(new Uint32Array([0]))
  render(<App />)
  fireEvent.click(button('5 · Set the Spread'))
  const tap = { detail: 1, clientX: 30, clientY: 50 }
  fireEvent.click(button(buy), tap)
  fireEvent.click(button('Sit out'), tap)
  expect(screen.getByText(/Clue paid/)).toBeTruthy()
  const second = { ...tap, clientY: 150 }
  fireEvent.click(button('Market B wide'), second)
  fireEvent.click(button('New round'), second)
  expect(field('Net score')).toBe('112 − 1 = 111')
  fireEvent.click(button('New round'))
  expect(button(buy)).toBeTruthy()
  expect(screen.queryByText('Net score')).toBeNull()
})

it.each([
  [1, 'win', 'tight', '160 − 1 = 159', '31.31'],
  [0, 'loss', 'wide', '40 − 1 = 39', '16.82'],
] as const)('opens and replays an unplayed spread invitation for seed %i', (seed, outcome, quote, net, expected) => {
  const path = '/?v=2&level=spread&seed=' + seed
  window.history.replaceState(null, '', path)
  render(<App />)
  for (let attempt = 0; attempt < 2; attempt++) {
    expect(screen.getByRole('heading', { name: 'Set the Spread' })).toBeTruthy()
    expect(screen.queryByText(/Final value|After the dealer|Expected points forgone/)).toBeNull()
    expect((screen.getByLabelText('Challenge link') as HTMLInputElement).value).toBe(location.origin + path)
    fireEvent.click(button(buy))
    fireEvent.click(button('Market A ' + quote))
    expect(field('Net score')).toBe(net)
    expect(screen.getByText('Expected points forgone · 0.00')).toBeTruthy()
    expect(screen.getByText('After the dealer ' + outcome)).toBeTruthy()
    expect(screen.getByText(/Best choice · Market/).textContent).toContain('Market A ' + quote + ' (' + expected)
    expect(screen.getByText('1.10 points before the fee')).toBeTruthy()
    expect(screen.getByText('0.10 points after the 1-point fee')).toBeTruthy()
    expect((screen.getByLabelText('Challenge link') as HTMLInputElement).value).toBe(location.origin + path)
    if (attempt === 0) fireEvent.click(button('Replay this round'))
  }
  fireEvent.click(button('New round'))
  expect(location.search).toBe('')
})

it('grades the choice on evidence even when tight earns more on seed zero', () => {
  window.history.replaceState(null, '', '/?v=2&level=spread&seed=0')
  render(<App />)
  fireEvent.click(button(buy))
  fireEvent.click(button('Market A tight'))
  expect(field('Net score')).toBe('60 − 1 = 59')
  expect(screen.getByText('Expected points forgone · 7.24')).toBeTruthy()
  expect(screen.getByText(/Your choice · Buy/).textContent).toContain('Points forgone · 0.00')
  expect(screen.getByText(/Your choice · A tight/).textContent).toContain('Points forgone · 7.24')
  fireEvent.click(button('Back to start'))
  expect(location.search).toBe('')
})

it.each([0, 1])('does not use an unpurchased clue for seed %i', seed => {
  window.history.replaceState(null, '', '/?v=2&level=spread&seed=' + seed)
  render(<App />)
  fireEvent.click(button('Market A wide'))
  expect(screen.getByText('Expected points forgone · 0.10')).toBeTruthy()
  expect(screen.queryByText(/After the dealer/)).toBeNull()
  fireEvent.click(button('Back to start'))
})
