import type { Market, World } from './world'

export function settle(world: World, market: Market, totalFees: number) {
  const trades = market === 'A' ? world.a : world.b
  const wins = trades.filter(trade => trade.dealer > 0).length
  const gross = trades.reduce((sum, trade) => sum + trade.dealer, 0)
  const net = gross - totalFees
  return {
    market, trades, wins, losses: trades.length - wins,
    gross, totalFees, net,
    outcome: net === 0 ? 'Tie' : net > 0 ? 'Win' : 'Loss',
    randomMarket: world.randomMarket,
    mixedMarket: world.randomMarket === 'A' ? 'B' : 'A',
  }
}

export type Settlement = ReturnType<typeof settle>
