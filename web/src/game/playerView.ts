import { levels } from '../engine/levels'
import type { Trade, World } from '../engine/world'

export type PlayerView = Readonly<{
  directions: readonly Trade['side'][]
  buys: number
  sells: number
  clues: readonly Trade[]
}>

export function playerView(world: World, revealed = 0): PlayerView {
  const limit = levels[world.level].fees.length
  if (!Number.isInteger(revealed) || revealed < 0 || revealed > limit) {
    throw new RangeError('Invalid clue count')
  }
  const directions = world.history.map(trade => trade.side)
  const buys = directions.filter(side => side === 'buy').length
  return {
    directions,
    buys,
    sells: directions.length - buys,
    clues: world.history.slice(0, revealed),
  }
}
