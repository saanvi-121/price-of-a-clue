import { expect, it } from 'vitest'
import { audit } from '../src/engine/audit'
import type { Level, Market } from '../src/engine/world'
import records from './data/audits.json'
import levels from './data/decisions.json'

function matches(actual: number, expected: number) {
  expect(Math.abs(actual - expected)).toBeLessThanOrEqual(1e-9)
}

it.each(records)('matches $level history "$history" market $market with $wins wins', record => {
  const { trades, fees } = levels[record.level as Level]
  const gross = 20 * record.wins - 8 * trades
  const review = audit(trades, fees, record.history, record.market as Market, gross)
  matches(review.bestStart, record.best_start)
  matches(review.pointsForgone, record.points_forgone)
  matches(review.clueSurprise, record.clue_surprise)
  matches(review.tradeSurprise, record.trade_surprise)
  matches(review.reconciledNet, record.net)
  expect(review.choices).toHaveLength(record.history.length + 1)
  for (const [index, choice] of review.choices.entries()) {
    expect(choice.visible).toBe(record.history.slice(0, index))
    expect(choice.missed).toBeGreaterThanOrEqual(0)
    matches(choice.missed, choice.best - choice.expected)
  }
})

it('grades purchases before the reveal and ignores trading results when grading', () => {
  const low = audit(10, [3, 1], 'WL', 'A', -80)
  const high = audit(10, [3, 1], 'WL', 'A', 120)
  const differentReveal = audit(10, [3, 1], 'WW', 'B', 0)
  expect(low.choices).toEqual(high.choices)
  expect(low.choices.slice(0, 2)).toEqual(differentReveal.choices.slice(0, 2))
  matches(low.choices[1].missed, 1)
  matches(low.pointsForgone, 1)
  matches(high.tradeSurprise - low.tradeSurprise, 200)
})

it('accepts every tied action including buying at the break-even price', () => {
  for (const market of ['A', 'B'] as const) {
    expect(audit(5, [3, 1], '', market, 0).pointsForgone).toBe(0)
  }
  expect(audit(10, [4], 'W', 'A', 0).pointsForgone).toBe(0)
})
