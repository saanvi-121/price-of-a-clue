import { expect, it } from 'vitest'
import { defaults, experiment, policies, presets } from '../src/engine/laboratory'
import cases from './data/lab.json'

it.each(Object.entries(cases))('matches the Python policies and branch actions for %s', (_, saved) => {
  const { trades, fees: [first, second], nodes } = saved
  const result = experiment({ trades, first, second })
  for (const key of policies) expect(result.net[key]).toBeCloseTo(saved.policies[key].mean_net, 9)
  expect(result.firstValue).toBeCloseTo(nodes.start.future_ev.buy + first, 9)
  expect(result.start).toEqual(nodes.start.optimal_actions)
  expect(result.win.optimalActions).toEqual(nodes.W.optimal_actions)
  expect(result.loss.optimalActions).toEqual(nodes.L.optimal_actions)
})

it('checks all four policies, optimal ties and marginal values at all 1,375 settings', () => {
  let count = 0
  for (let trades = 1; trades <= 25; trades++) {
    for (let first = 0; first <= 10; first++) {
      for (let second = 0; second <= 4; second++) {
        const result = experiment({ trades, first, second })
        const one = 0.4 * trades - first
        const all = 0.48 * trades - first - second
        const gain = 2 * trades / 15 - second
        const optimal = Math.max(0, one + 0.6 * Math.max(0, gain))
        const expected = { free: 0, one, all, optimal }
        for (const key of policies) expect(result.net[key]).toBeCloseTo(expected[key], 9)
        expect(result.best).toEqual(policies.filter(key => Math.abs(optimal - expected[key]) <= 1e-9))
        expect(result.win.gain).toBeCloseTo(-second, 9)
        expect(result.loss.gain).toBeCloseTo(gain, 9)
        count++
      }
    }
  }
  expect(count).toBe(1375)
})

it('accepts both free information and ties at the loss threshold', () => {
  expect(experiment({ trades: 1, first: 0, second: 0 }).best).toEqual(['all', 'optimal'])
  const tie = experiment({ trades: 15, first: 6, second: 2 })
  expect(tie.best).toEqual(['free', 'one', 'optimal'])
  expect(tie.loss.optimalActions).toEqual(['B', 'buy'])
  expect(presets.map(p => p.title)).toEqual(['The Short Round', 'One More Clue', 'The Unlock'])
})

it('rejects fractional, nonfinite and out-of-range settings', () => {
  for (const invalid of [{ trades: 0 }, { trades: 26 }, { trades: 1.5 }, { first: -1 },
    { first: 11 }, { second: -1 }, { second: 5 }, { second: NaN }]) {
    expect(() => experiment({ ...defaults, ...invalid })).toThrow(RangeError)
  }
})
