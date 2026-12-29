// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import App from '../src/App'
import { generateWorld } from '../src/engine/world'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function click(name: string) {
  fireEvent.click(screen.getByRole('button', { name }))
}

function openSeed(seed: number) {
  render(<App />)
  fireEvent.click(screen.getByText('Test a round'))
  click('Seed ' + seed)
}

function checkEvidence(seed: number, count: number) {
  const { history } = generateWorld('second_clue', seed)
  const main = screen.getByRole('main')
  const labels = Array.from(main.querySelectorAll('[aria-label],[title],[alt]'))
    .flatMap(node => ['aria-label', 'title', 'alt'].map(name => node.getAttribute(name)))
  expect([main.textContent, ...labels].join(' ')).not.toMatch(/optimal|recommended|random market|mixed market|expected points|future payoff|seed/i)
  expect(screen.queryAllByText(/Final value/)).toHaveLength(count)
  expect(screen.queryAllByText(/You (won|lost)/)).toHaveLength(count)
  const articles = screen.queryAllByRole('article')
  expect(articles).toHaveLength(count)
  articles.forEach((article, index) => {
    const trade = history[index]
    const clue = within(article)
    expect(clue.getByText('Final value · ' + trade.value + ' points')).toBeTruthy()
    expect(clue.getByText(trade.side === 'buy' ? /customer bought.*You sold for 102/ : /customer sold.*You paid 98/)).toBeTruthy()
    expect(clue.getByText(trade.dealer > 0 ? 'You won 12 points' : 'You lost 8 points')).toBeTruthy()
  })
}

it.each([0, 26])('shows free history and only purchased results for seed %i', seed => {
  openSeed(seed)
  const directions = generateWorld('second_clue', seed).history.map(trade => trade.side)
  expect(screen.getByText(seed === 0 ? '491 buys · 509 sells' : '489 buys · 511 sells')).toBeTruthy()
  expect(screen.getByText('First five orders — ' + directions.slice(0, 5).join(', '))).toBeTruthy()
  fireEvent.click(screen.getByText('All 1,000 orders'))
  expect(screen.getByText(directions.join(', '))).toBeTruthy()
  checkEvidence(seed, 0)
  expect(screen.queryByText(/Buy clue 2/)).toBeNull()
  const first = screen.getByRole('button', { name: 'Buy clue 1 · 3 points' })
  fireEvent.click(first)
  fireEvent.click(first)
  expect(screen.getByText('Fees paid · 3 points')).toBeTruthy()
  checkEvidence(seed, 1)
  click('Buy clue 2 · 1 point')
  checkEvidence(seed, 2)
  expect(screen.queryByText(/Buy clue/)).toBeNull()
  click('Choose B')
  expect(screen.getByText('Market B locked in for 10 trades')).toBeTruthy()
  expect(screen.getByText('Fees paid · 4 points')).toBeTruthy()
})

it.each(['A', 'B'])('allows a free choice of %s and locks further actions', market => {
  openSeed(0)
  click('Choose ' + market)
  expect(screen.getByText('Fees paid · 0 points')).toBeTruthy()
  expect(screen.getByText('Market ' + market + ' locked in for 10 trades')).toBeTruthy()
  expect(screen.queryByRole('button', { name: /Choose|Buy clue/ })).toBeNull()
  click('Back to start')
  expect(screen.getByRole('button', { name: 'Play with clues' })).toBeTruthy()
})

it('draws one seed through the normal entry and allows stopping after one clue', () => {
  const draws = vi.spyOn(crypto, 'getRandomValues').mockReturnValueOnce(new Uint32Array([26]))
  render(<App />)
  click('Play with clues')
  click('Buy clue 1 · 3 points')
  click('Choose A')
  expect(draws).toHaveBeenCalledTimes(1)
  expect(screen.getByText('Fees paid · 3 points')).toBeTruthy()
  expect(screen.queryByText(/Buy clue 2/)).toBeNull()
  checkEvidence(26, 1)
})

it('keeps the next action out from under a second tap while preserving keyboard focus', () => {
  openSeed(26)
  const focus = vi.spyOn(HTMLElement.prototype, 'focus')
  fireEvent.click(screen.getByText('Buy clue 1 · 3 points'), { detail: 1 })
  expect(document.activeElement).toBe(screen.getByRole('article'))
  expect(focus).toHaveBeenLastCalledWith({ preventScroll: true })
  expect(screen.getByText('Fees paid · 3 points')).toBeTruthy()
  fireEvent.click(screen.getByText('Buy clue 2 · 1 point'), { detail: 0 })
  expect(document.activeElement).toBe(screen.getAllByRole('article')[1])
  expect(focus).toHaveBeenLastCalledWith({ preventScroll: false })
  expect(screen.getByText('Fees paid · 4 points')).toBeTruthy()
})

it('explains the dealer role, commitment and fee deduction without the practice tutorial', () => {
  openSeed(0)
  expect(screen.getByText(/when a customer buys, you sell/i)).toBeTruthy()
  expect(screen.getByText(/locks in all 10 future trades/i)).toBeTruthy()
  expect(screen.getByText(/each fee comes off your score once/i)).toBeTruthy()
  checkEvidence(0, 0)
})
