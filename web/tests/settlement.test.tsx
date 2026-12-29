// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import App from '../src/App'
import type { Level } from '../src/engine/world'
import { createRound, mainRoundReducer, roundView } from '../src/game/round'
import levels from './data/decisions.json'
import examples from './data/rounds.json'

afterEach(cleanup)

it.each(examples)('settles both markets at every fee for $level seed $seed', example => {
  const level = example.level as Level
  const ready = createRound(level, example.seed)
  const { world } = ready
  const prices = levels[level].fees
  let round = mainRoundReducer(ready, { type: 'inspect', step: ready.step })
  for (let count = 0; count <= prices.length; count++) {
    expect(roundView(round)).not.toHaveProperty('result')
    const fees = prices.slice(0, count).reduce((sum, fee) => sum + fee, 0)
    for (const market of ['A', 'B'] as const) {
      const action = { type: 'choose', step: round.step, market } as const
      const resolved = mainRoundReducer(round, action)
      expect(resolved.phase).toBe('resolved')
      expect(mainRoundReducer(resolved, action)).toBe(resolved)
      const { result } = roundView(resolved)
      const pattern = example[market]
      const wins = pattern.split('W').length - 1
      const gross = market === 'A' ? example.grossA : example.grossB
      const net = 20 * wins - 8 * pattern.length - fees
      expect(result).toMatchObject({
        market, wins, losses: pattern.length - wins, gross, totalFees: fees, net,
        randomMarket: example.randomMarket,
        mixedMarket: example.randomMarket === 'A' ? 'B' : 'A',
        outcome: net > 0 ? 'Win' : net < 0 ? 'Loss' : 'Tie',
      })
      expect(result?.trades).toBe(market === 'A' ? world.a : world.b)
      expect(roundView(resolved).result).toStrictEqual(result)
    }
    if (count < prices.length) round = mainRoundReducer(round, { type: 'buy', step: round.step })
  }
})

function startSeed26() {
  const ui = render(<App />)
  fireEvent.click(screen.getByText('Test a round'))
  fireEvent.click(screen.getByRole('button', { name: 'Seed 26' }))
  return ui
}

it('shows the immediate seed 26 loss, with only the ten selected trades in the breakdown', () => {
  const ui = startSeed26()
  fireEvent.click(screen.getByRole('button', { name: 'Buy clue 1 · 3 points' }))
  expect(screen.queryByText('Inside the markets')).toBeNull()
  expect(screen.queryByText(/Dealer breakdown/)).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Choose A' }))
  ui.rerender(<App />)
  expect(screen.getByText('Loss · -3 points')).toBeTruthy()
  expect(screen.getByText('4 wins × 12 − 6 losses × 8')).toBeTruthy()
  expect(screen.getByText('Gross trading profit · 0 points')).toBeTruthy()
  expect(screen.getByText('Net score · 0 − 3 = -3 points')).toBeTruthy()
  expect(screen.getByText(/In Market B, every customer/)).toBeTruthy()
  expect(screen.getByText(/In Market A, each customer/)).toBeTruthy()
  fireEvent.click(screen.getByText('See all 10 trades in Market A'))
  const rows = within(screen.getByRole('table')).getAllByRole('row').slice(1)
  expect(rows.map(row => row.lastElementChild?.textContent)).toEqual([
    'Loss -8', 'Win +12', 'Loss -8', 'Loss -8', 'Win +12',
    'Win +12', 'Loss -8', 'Loss -8', 'Win +12', 'Loss -8',
  ])
})

it('labels zero net as a tie when no clues were purchased', () => {
  startSeed26()
  fireEvent.click(screen.getByRole('button', { name: 'Choose A' }))
  expect(screen.getByText('Tie · 0 points')).toBeTruthy()
  expect(screen.getByText('Net score · 0 − 0 = 0 points')).toBeTruthy()
})

it('explains a seed 26 loss with zero missed points only after commitment', () => {
  startSeed26()
  fireEvent.click(screen.getByRole('button', { name: 'Buy clue 1 · 3 points' }))
  expect(screen.queryByText('Your decisions')).toBeNull()
  expect(screen.queryByText(/Points forgone/)).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Choose A' }))
  expect(screen.getByText('Loss · -3 points')).toBeTruthy()
  const breakdown = screen.getByRole('main').querySelector('dl')
  expect(Array.from(breakdown!.querySelectorAll('dd'), cell => cell.textContent))
    .toEqual(['+1.20', '0.00', '+0.80', '-5.00', '-3.00'])
  fireEvent.click(screen.getByText('Review each choice'))
  expect(screen.getAllByText('Points forgone · 0.00')).toHaveLength(3)
  expect(screen.getByText('Best available · Buy a clue (+1.20)')).toBeTruthy()
  expect(screen.getByText('Best available · Choose A (+5.00)')).toBeTruthy()
})
