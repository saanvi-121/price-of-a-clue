import { settle } from '../engine/settlement'
import { generateWorld, type Market, type Trade, type World } from '../engine/world'

export type PracticeResult = {
  market: Market
  seed: number
  trades: readonly Trade[]
  wins: number
  losses: number
  outcome: ReturnType<typeof settle>['outcome']
  total: number
}

export type PracticeRound = {
  world: World
  result: PracticeResult | null
}

export function newPractice(previousSeed?: number): PracticeRound {
  let seed = crypto.getRandomValues(new Uint32Array(1))[0]
  while (seed === previousSeed) {
    seed = crypto.getRandomValues(new Uint32Array(1))[0]
  }
  return { world: generateWorld('one_clue', seed), result: null }
}

export function commit(round: PracticeRound, market: Market): PracticeRound {
  if (round.result) return round
  const { world } = round
  const { trades, wins, losses, net, outcome } = settle(world, market, 0)
  return {
    world,
    result: { market, seed: world.seed, trades, wins, losses, outcome, total: net },
  }
}

export function replay(round: PracticeRound): PracticeRound {
  return { world: round.world, result: null }
}
