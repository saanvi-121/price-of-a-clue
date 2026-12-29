import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { generateWorld, type Level, type Trade } from '../src/engine/world'
import { playerView } from '../src/game/playerView'
import rounds from './data/rounds.json'

function outcomes(trades: readonly Trade[]) {
  return trades.map(trade => trade.dealer > 0 ? 'W' : 'L').join('')
}

function gross(trades: readonly Trade[]) {
  return trades.reduce((total, trade) => total + trade.dealer, 0)
}

it.each(rounds)('matches $level seed $seed', expected => {
  const world = generateWorld(expected.level as Level, expected.seed)
  const { level, seed, randomMarket, a, b } = world
  const { buys, clues } = playerView(world, level === 'one_clue' ? 1 : 2)
  expect(world.history).toHaveLength(1000)
  expect({
    level, seed, randomMarket, buys, clues,
    pattern: outcomes(clues),
    A: outcomes(a),
    B: outcomes(b),
    grossA: gross(a),
    grossB: gross(b),
  }).toStrictEqual(expected)
})

it('keeps futures fixed across clue reveals and repeated renders', () => {
  const world = generateWorld('second_clue', 26)
  const original = structuredClone(world)
  const initial = playerView(world)
  expect(initial).toStrictEqual({
    directions: world.history.map(trade => trade.side),
    buys: 489, sells: 511, clues: [],
  })
  function History() {
    const view = playerView(world, 1)
    return <p>{view.buys} buys, {view.sells} sells, first value {view.clues[0].value}</p>
  }
  const first = renderToStaticMarkup(<History />)
  expect(playerView(world, 2).clues).toEqual(original.history.slice(0, 2))
  expect(renderToStaticMarkup(<History />)).toBe(first)
  expect(world).toStrictEqual(original)
  expect(generateWorld(world.level, world.seed)).toStrictEqual(original)
})

it('limits reveals to the level allowance', () => {
  const world = generateWorld('one_clue', 0)
  for (const count of [-1, 0.5, 2]) {
    expect(() => playerView(world, count)).toThrow(RangeError)
  }
})

it.each([-1, 0.5, 4294967296])('rejects invalid seed %s', seed => {
  expect(() => generateWorld('unlock', seed)).toThrow(RangeError)
})
