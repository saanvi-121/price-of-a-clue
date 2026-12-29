import { levels } from '../engine/levels'
import { audit } from '../engine/audit'
import { parallelReplay } from '../engine/replay'
import { settle } from '../engine/settlement'
import { decision } from '../engine/decision'
import { generateWorld, type Level, type Market, type World } from '../engine/world'
import { playerView } from './playerView'

type Status =
  | { phase: 'ready' | 'inspect'; market: null }
  | { phase: 'committed' | 'resolved'; market: Market }

export type Round = Readonly<Status & {
  world: World
  step: number
  revealed: number
}>

export type RoundAction = { step: number } & (
  | { type: 'inspect' | 'buy' | 'resolve' | 'replay' }
  | { type: 'choose'; market: Market }
  | { type: 'newRound'; seed: number }
)

export function createRound(level: Level, seed: number): Round {
  return { world: generateWorld(level, seed), phase: 'ready', step: 0, revealed: 0, market: null }
}

function visibleHistory({ world, revealed }: Round) {
  return world.history.slice(0, revealed).map(trade => trade.dealer > 0 ? 'W' : 'L').join('')
}

function nextPrice(round: Round) {
  if (round.phase !== 'inspect') return null
  const { world, revealed } = round
  const prices = levels[world.level].fees
  const { values } = decision(world.a.length, prices, visibleHistory(round))
  // A clue can be available even when buying it is suboptimal.
  return values.buy === undefined ? null : prices[revealed]
}

export function roundView(round: Round) {
  const { world, phase, market, step, revealed } = round
  const { fees } = levels[world.level]
  const paid = fees.slice(0, revealed)
  const totalFees = paid.reduce((total: number, price) => total + price, 0)
  const result = phase === 'resolved' ? settle(world, market, totalFees) : null
  return {
    ...playerView(world, revealed),
    level: world.level, phase, market, step, paid,
    totalFees,
    nextPrice: nextPrice(round),
    ...(result && {
      result: {
        ...result,
        review: audit(result.trades.length, fees, visibleHistory(round), result.market, result.gross),
        replay: parallelReplay(world, fees, result),
      },
    }),
  }
}

export type RoundView = ReturnType<typeof roundView>

export function roundReducer(round: Round, action: RoundAction): Round {
  if (action.step !== round.step) return round
  // Never reuse a step, even when replaying the same seed.
  const step = round.step + 1
  switch (action.type) {
    case 'inspect':
      if (round.phase !== 'ready') return round
      return { ...round, step, phase: 'inspect' }
    case 'buy':
      if (nextPrice(round) === null) return round
      return { ...round, step, revealed: round.revealed + 1 }
    case 'choose':
      if (round.phase !== 'inspect') return round
      return { ...round, step, phase: 'committed', market: action.market }
    case 'resolve':
      if (round.phase !== 'committed') return round
      return { ...round, step, phase: 'resolved' }
    case 'replay':
    case 'newRound': {
      if (round.phase !== 'resolved') return round
      let world = round.world
      if (action.type === 'newRound') {
        if (action.seed === world.seed) return round
        world = generateWorld(world.level, action.seed)
      }
      return { world, step, phase: 'inspect', revealed: 0, market: null }
    }
  }
}

// The main round reveals the score immediately after an accepted choice.
export function mainRoundReducer(round: Round, action: RoundAction): Round {
  const next = roundReducer(round, action)
  if (next === round || next.phase !== 'committed') return next
  return roundReducer(next, { type: 'resolve', step: next.step })
}
