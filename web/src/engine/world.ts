import { levels, type Level } from './levels.ts'
export type { Level } from './levels.ts'

export const ruleVersion = 1
export type Market = 'A' | 'B'
export type Trade = Readonly<{
  side: 'buy' | 'sell'
  price: 102 | 98
  value: 110 | 90
  dealer: number
}>

export function stream(seed: number) {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) {
    throw new RangeError('Invalid seed')
  }
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let mixed = Math.imul(state ^ (state >>> 15), state | 1)
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61)
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 0x100000000
  }
}

export function generateWorld(level: Level, seed: number) {
  if (!Object.hasOwn(levels, level)) throw new RangeError('Invalid level')
  const draw = stream(seed)
  const randomMarket: Market = draw() < 0.5 ? 'A' : 'B'

  function trade(market: Market): Trade {
    // Version 1 always consumes three draws, even for an informed order.
    const high = draw() < 0.5
    const informed = draw() < 0.4
    const coinBuys = draw() < 0.5
    const buys = market !== randomMarket && informed ? high : coinBuys
    const value = high ? 110 : 90
    const price = buys ? 102 : 98
    return Object.freeze({
      side: buys ? 'buy' : 'sell',
      price,
      value,
      dealer: buys ? price - value : value - price,
    })
  }

  const history = Object.freeze(Array.from({ length: 1000 }, () => trade('A')))
  const length = levels[level].trades
  const a = Object.freeze(Array.from({ length }, () => trade('A')))
  const b = Object.freeze(Array.from({ length }, () => trade('B')))
  return Object.freeze({ version: ruleVersion, level, seed, randomMarket, history, a, b })
}

export type World = ReturnType<typeof generateWorld>
