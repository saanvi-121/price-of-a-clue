import { expect, it } from 'vitest'
import { belief, decision, type Action } from '../src/engine/decision'
import levels from './data/decisions.json'

function matchNumber(actual: number | undefined, expected: number) {
  expect(Math.abs((actual ?? NaN) - expected)).toBeLessThanOrEqual(1e-9)
}

const cases = Object.entries(levels).flatMap(([level, { trades, fees, nodes }]) =>
  Object.entries(nodes).map(([state, expected]) => ({ level, trades, fees, state, expected })),
)

it.each(cases)('matches the Python decision for $level at $state', ({ trades, fees, state, expected }) => {
  const result = decision(trades, fees, state === 'start' ? '' : state)
  matchNumber(result.probabilityARandom, expected.p_A_random)
  expect(result.optimalActions).toEqual(expected.optimal_actions)
  expect(Object.keys(result.values)).toEqual(Object.keys(expected.future_ev))
  expect(Object.keys(result.pointsForgone)).toEqual(Object.keys(expected.points_forgone))
  for (const [action, value] of Object.entries(expected.future_ev)) {
    matchNumber(result.values[action as Action], value)
  }
  for (const [action, gap] of Object.entries(expected.points_forgone)) {
    matchNumber(result.pointsForgone[action as Action], gap)
  }
})

it('buys again only after a loss in the ten-trade two-clue round', () => {
  expect(belief('W')).toBe(0.625)
  expect(decision(10, [3, 1], 'W').optimalActions).toEqual(['A'])
  const loss = decision(10, [3, 1], 'L')
  expect(loss.optimalActions).toEqual(['buy'])
  matchNumber(loss.pointsForgone.B, 1 / 3)
  expect(decision(10, [5, 1], 'L')).toEqual(loss)
})

it('accepts both free picks at five trades and prefers stopping on a three-way tie', () => {
  expect(decision(5, [3, 1]).optimalActions).toEqual(['A', 'B'])
  expect(decision(10, [4]).optimalActions).toEqual(['A', 'B', 'buy'])
})

it('compares unrounded values even when both display as zero', () => {
  const result = decision(10, [3.9999])
  expect(result.optimalActions).toEqual(['buy'])
  matchNumber(result.pointsForgone.A, 0.0001)
})

it('rejects unknown outcomes and more observations than paid clues', () => {
  expect(() => decision(10, [3], 'X')).toThrow(RangeError)
  expect(() => decision(10, [3], 'WL')).toThrow(RangeError)
})
