import { decision } from './decision'
import { levels } from './levels'

export const limits = { trades: [1, 25], first: [0, 10], second: [0, 4] } as const
export type Settings = Record<keyof typeof limits, number>
export const presets = Object.values(levels).flatMap(({ title, trades, fees }) =>
  fees.length === 2 ? [{ title, settings: { trades, first: fees[0], second: fees[1] } }] : [],
)
export const defaults = presets.find(preset => preset.title === levels.second_clue.title)!.settings

export const policies = ['free', 'one', 'all', 'optimal'] as const
export type Policy = typeof policies[number]

export function experiment(settings: Settings) {
  for (const key of Object.keys(limits) as (keyof Settings)[]) {
    const [min, max] = limits[key]
    const value = settings[key]
    if (!Number.isInteger(value) || value < min || value > max) throw new RangeError(key)
  }
  const { trades, first, second } = settings
  const fees = [first, second]
  const start = decision(trades, fees)
  // Force the first purchase by taking its action value. With a free second
  // observation, stopping can only tie observing, so subtract its price once
  // afterwards to evaluate the policy that always buys both.
  const net = {
    free: start.values.A,
    one: decision(trades, [first]).values.buy!,
    all: decision(trades, [first, 0]).values.buy! - second,
    optimal: Math.max(...Object.values(start.values)),
  }
  const best = policies.filter(key => net.optimal - net[key] <= 1e-9)

  function branch(history: 'W' | 'L') {
    const { values, optimalActions } = decision(trades, fees, history)
    const gain = values.buy! - Math.max(values.A, values.B)
    return { gross: gain + second, gain, optimalActions }
  }
  const firstValue = start.values.buy! + first
  return { net, best, firstValue, start: start.optimalActions, win: branch('W'), loss: branch('L') }
}
