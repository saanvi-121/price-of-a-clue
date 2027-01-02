import { expect, it } from 'vitest'
import {
  generateSpreadWorld, settleSpread, spreadDecision, spreadModel, type Commitment,
} from '../src/engine/spread'
import cases from './data/spread.json'

function match(actual: number, exact: string | number) {
  const [numerator, denominator = 1] = String(exact).split('/').map(Number)
  expect(Math.abs(actual - numerator / denominator)).toBeLessThanOrEqual(1e-9)
}

it('uses the flagship parameters by default', () => {
  expect(spreadModel).toEqual(cases.flagship.model)
})

for (const [name, { model, nodes, rounds }] of Object.entries(cases)) {
  for (const state of ['start', 'W', 'L'] as const) {
    it(`${name} matches exact Python values and tie order at ${state}`, () => {
      const expected = nodes[state]
      const actual = spreadDecision(state === 'start' ? '' : state, model)
      match(actual.probability, expected.probability)
      match(actual.probabilityARandom, expected.probabilityARandom)
      expect(actual.optimalActions).toEqual(expected.optimalActions)
      expect(actual.preferred).toBe(expected.optimalActions[0])
      expect(Object.keys(actual.values)).toEqual(Object.keys(expected.values))
      for (const [action, value] of Object.entries(expected.values)) {
        match(actual.values[action as keyof typeof actual.values]!, value)
      }
    })
  }

  it.each(rounds)(`${name} seed $seed $action purchased=$purchased`, expected => {
    const world = generateSpreadWorld(expected.seed, model)
    expect(world.randomMarket).toBe(expected.randomMarket)
    expect(world.clue).toBe(expected.clue)
    const result = settleSpread(world, expected.action as Commitment, expected.purchased)
    expect(result.trades.map(t => t.dealer)).toEqual(expected.payoffs)
    expect(result.trades.map(t => t.filled)).toEqual(expected.payoffs.map(x => x !== 0))
    expect(result.fills).toBe(expected.fills)
    match(result.gross, expected.gross)
    match(result.totalFees, expected.totalFees)
    match(result.net, expected.net)
  })
}

it('accepts near ties only within the project tolerance', () => {
  const at = (fee: number) => spreadDecision('', { ...spreadModel, fee }).optimalActions
  expect(at(1.1 - 5e-10)).toEqual(['A wide', 'buy'])
  expect(at(1.1 - 2e-9)).toEqual(['buy'])
  expect(at(1.1 + 2e-9)).toEqual(['A wide'])
})

it('shares the same opportunities across quotes and replays', () => {
  const world = generateSpreadWorld(2)
  const tight = settleSpread(world, 'A tight', false)
  const wide = settleSpread(world, 'A wide', true)
  expect(wide).toEqual(settleSpread(generateSpreadWorld(2), 'A wide', true))
  expect(wide.trades.map(t => t.filled ? t.dealer : 0))
    .toEqual(tight.trades.map(t => t.wideFill ? t.dealer + 4 : 0))
})
