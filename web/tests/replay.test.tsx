// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import App from '../src/App'
import { parallelReplay } from '../src/engine/replay'
import { settle } from '../src/engine/settlement'
import { generateWorld, type Level } from '../src/engine/world'
import levels from './data/decisions.json'
import examples from './data/rounds.json'

afterEach(cleanup)

it.each(examples)('keeps both sequences and independent strategy fees for $level seed $seed', example => {
  const level = example.level as Level
  const world = generateWorld(level, example.seed)
  const { fees, nodes } = levels[level]
  const reference = new Map(Object.entries(nodes))
  const start = reference.get('start')!
  let optimalCount = 0
  while (reference.get(example.pattern.slice(0, optimalCount) || 'start')!.optimal_actions[0] === 'buy') {
    optimalCount++
  }
  const counts = { free: 0, one: 1, all: fees.length, optimal: optimalCount }
  expect(start.future_ev.A).toBe(start.future_ev.B)
  for (const market of ['A', 'B'] as const) {
    for (let count = 0; count <= fees.length; count++) {
      const paid = fees.slice(0, count).reduce((sum, fee) => sum + fee, 0)
      const result = settle(world, market, paid)
      const replay = parallelReplay(world, fees, result)
      expect(replay.picked).toBe(market)
      expect(replay[market]).toBe(result)
      expect(replay.A.trades).toBe(world.a)
      expect(replay.B.trades).toBe(world.b)
      expect(replay.A.net).toBe(example.grossA - paid)
      expect(replay.B.net).toBe(example.grossB - paid)
      expect(replay.strategies.map(row => row.rule)).toEqual(['free', 'one', 'all', 'optimal'])
      for (const row of replay.strategies) {
        const clues = counts[row.rule]
        const history = example.pattern.slice(0, clues)
        const { A, B } = reference.get(history || 'start')!.future_ev
        const strategyFees = fees.slice(0, clues).reduce((sum, fee) => sum + fee, 0)
        expect(row).toMatchObject({
          clues, market: A >= B ? 'A' : 'B', paid: strategyFees,
          net: (A >= B ? example.grossA : example.grossB) - strategyFees,
        })
      }
    }
  }
})

it('compares seed 26 after settlement and preserves the original score and audit on reopen', () => {
  render(<App />)
  function click(name: string) {
    fireEvent.click(screen.getByText(name))
  }
  click('Test a round')
  click('Seed 26')
  click('Buy clue 1 · 3 points')
  expect(screen.queryByText(/Compare both markets/)).toBeNull()
  click('Choose A')
  const original = screen.getByRole('main').textContent
  for (let attempt = 0; attempt < 2; attempt++) {
    click('Compare both markets and strategies')
    expect(screen.getByText('Your pick').parentElement?.textContent).toContain('Market A')
    expect(screen.getByText('-3 net points')).toBeTruthy()
    expect(screen.getByText('+57 net points')).toBeTruthy()
    const table = screen.getByRole('table', { name: 'Results for this round' })
    const rows = within(table).getAllByRole('row').slice(1)
    expect(rows.map(row => Array.from(row.children, cell => cell.textContent))).toEqual([
      ['Free', 'A', '0', '0', '0'],
      ['One clue', 'A', '1', '3', '-3'],
      ['All clues', 'A', '2', '4', '-4'],
      ['Optimal', 'A', '1', '3', '-3'],
    ])
    click('Compare trades side by side')
    const trades = screen.getByRole('table', { name: 'Dealer points before fees' })
    expect(within(trades).getAllByRole('row')).toHaveLength(11)
    click('Close parallel replay')
    expect(screen.getByRole('main').textContent).toBe(original)
  }
})
