import { decision } from './decision'
import { settle, type Settlement } from './settlement'
import type { World } from './world'

const rules = ['free', 'one', 'all', 'optimal'] as const
type Rule = typeof rules[number]

function playRule(world: World, fees: readonly number[], rule: Rule) {
  let history = ''
  let paid = 0
  while (true) {
    const { values, optimalActions } = decision(world.a.length, fees, history)
    const buy = values.buy !== undefined && (
      rule === 'all' ||
      (rule === 'one' && history.length === 0) ||
      (rule === 'optimal' && optimalActions[0] === 'buy')
    )
    if (!buy) {
      const market = values.A >= values.B ? 'A' : 'B'
      const { net } = settle(world, market, paid)
      return { rule, market, clues: history.length, paid, net }
    }

    // Read the next result only once this rule has paid for it.
    paid += fees[history.length]
    history += world.history[history.length].dealer > 0 ? 'W' : 'L'
  }
}

export function parallelReplay(world: World, fees: readonly number[], actual: Settlement) {
  const other = settle(world, actual.market === 'A' ? 'B' : 'A', actual.totalFees)
  return {
    A: actual.market === 'A' ? actual : other,
    B: actual.market === 'B' ? actual : other,
    picked: actual.market,
    strategies: rules.map(rule => playRule(world, fees, rule)),
  }
}

export type Replay = ReturnType<typeof parallelReplay>
