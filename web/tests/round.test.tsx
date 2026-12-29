// @vitest-environment jsdom
import { fireEvent, render } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import type { Level } from '../src/engine/world'
import { createRound, roundReducer, roundView, type Round } from '../src/game/round'
import { CluePurchase } from '../src/ui/CluePurchase'
import levels from './data/decisions.json'
import examples from './data/rounds.json'

function inspect(level: Level = 'second_clue', seed = 26) {
  return roundReducer(createRound(level, seed), { type: 'inspect', step: 0 })
}

function buy(round: Round) {
  return roundReducer(round, { type: 'buy', step: round.step })
}

for (const market of ['A', 'B'] as const) {
  it.each([0, 1, 2])(`locks ${market} after %i purchases and charges once`, count => {
    let round = inspect()
    for (let i = 0; i < count; i++) round = buy(round)
    const chosen = roundReducer(round, { type: 'choose', market, step: round.step })
    const result = roundReducer(chosen, { type: 'resolve', step: chosen.step })
    expect(chosen.phase).toBe('committed')
    expect(result.phase).toBe('resolved')
    for (const state of [chosen, result]) {
      const { step } = state
      expect(roundView(state)).toMatchObject({ market, totalFees: [0, 3, 4][count], nextPrice: null })
      expect(buy(state)).toBe(state)
      expect(roundReducer(state, { type: 'choose', market: market === 'A' ? 'B' : 'A', step })).toBe(state)
      expect(roundReducer(state, { type: 'inspect', step })).toBe(state)
    }
    expect(roundReducer(result, { type: 'resolve', step: result.step })).toBe(result)
  })
}

it.each(examples)('reveals only paid A trades for $level seed $seed', example => {
  const level = example.level as Level
  const prices = levels[level].fees
  let round = inspect(level, example.seed)
  for (let count = 0; count <= prices.length; count++) {
    const view = roundView(round)
    const paid = prices.slice(0, count)
    expect(view).toStrictEqual({
      directions: round.world.history.map(trade => trade.side),
      buys: example.buys,
      sells: 1000 - example.buys,
      clues: example.clues.slice(0, count),
      level, phase: 'inspect', market: null, step: count + 1, paid,
      totalFees: paid.reduce((sum, price) => sum + price, 0),
      nextPrice: prices[count] ?? null,
    })
    if (count < prices.length) round = buy(round)
  }
  expect(buy(round)).toBe(round)
})

it('rejects premature actions and keeps old taps invalid across resets', () => {
  const ready = createRound('second_clue', 26)
  expect(buy(ready)).toBe(ready)
  const start = inspect()
  const oldTap = { type: 'buy', step: start.step } as const
  expect(roundReducer(start, { type: 'resolve', step: start.step })).toBe(start)
  const first = buy(start)
  expect(roundReducer(first, { type: 'choose', step: start.step, market: 'B' })).toBe(first)
  const chosen = roundReducer(first, { type: 'choose', market: 'A', step: first.step })
  expect(roundReducer(chosen, { type: 'replay', step: chosen.step })).toBe(chosen)
  const result = roundReducer(chosen, { type: 'resolve', step: chosen.step })
  const step = result.step
  const replay = roundReducer(result, { type: 'replay', step })
  expect(replay.world).toBe(start.world)
  expect(roundReducer(result, { type: 'newRound', step, seed: 26 })).toBe(result)
  const fresh = roundReducer(result, { type: 'newRound', step, seed: 0 })
  expect(fresh.world).toEqual(createRound('second_clue', 0).world)
  for (const reset of [replay, fresh]) {
    expect(roundView(reset)).toMatchObject({ market: null, clues: [], totalFees: 0, nextPrice: 3 })
    expect(roundReducer(reset, oldTap)).toBe(reset)
  }
})

it('captures the rendered step for both rapid taps and requires a fresh second purchase', () => {
  const start = inspect()
  const dispatch = vi.fn()
  const ui = render(<CluePurchase view={roundView(start)} dispatch={dispatch} />)
  const firstButton = ui.getByRole('button', { name: 'Buy clue 1 · 3 points' })
  fireEvent.click(firstButton)
  fireEvent.click(firstButton)
  expect(dispatch.mock.calls).toEqual([[{ type: 'buy', step: 1 }], [{ type: 'buy', step: 1 }]])
  const first = roundReducer(start, dispatch.mock.calls[0][0])
  expect(roundReducer(first, dispatch.mock.calls[1][0])).toBe(first)
  ui.rerender(<CluePurchase view={roundView(first)} dispatch={dispatch} />)
  expect(ui.getByText('Fees paid · 3 points')).toBeTruthy()
  fireEvent.click(ui.getByRole('button', { name: 'Clue 1 · Paid 3 points' }))
  expect(dispatch).toHaveBeenCalledTimes(2)
  fireEvent.click(ui.getByRole('button', { name: 'Buy clue 2 · 1 point' }))
  const second = roundReducer(first, dispatch.mock.calls[2][0])
  expect(roundView(second).totalFees).toBe(4)
  expect(roundReducer(second, dispatch.mock.calls[2][0])).toBe(second)
  ui.unmount()
})
