import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import type { Level, Market, Trade, World } from '../src/engine/world'
import { createRound, mainRoundReducer, roundView, type Round } from '../src/game/round'
import { InformationShop } from '../src/ui/InformationShop'
import examples from './data/rounds.json'

// Keep the public order direction and price fixed while reversing the dealer outcome.
function reverseOutcome(trade: Trade): Trade {
  const value = trade.value === 90 ? 110 : 90
  const dealer = trade.side === 'buy' ? trade.price - value : value - trade.price
  return { ...trade, value, dealer }
}

function inspect(round: Round) {
  return mainRoundReducer(round, { type: 'inspect', step: round.step })
}

function buy(round: Round) {
  return mainRoundReducer(round, { type: 'buy', step: round.step })
}

function finish(round: Round, market: Market) {
  const resolved = mainRoundReducer(round, { type: 'choose', market, step: round.step })
  const { result } = roundView(resolved)
  if (!result) throw new Error('Expected a settled round')
  return result
}

function shop(round: Round) {
  return renderToStaticMarkup(
    <InformationShop view={roundView(round)} dispatch={() => {}} onHome={() => {}} onPlay={() => {}} />,
  )
}

function expectSameGrades(original: Round, world: World) {
  const alternate = { ...original, world }
  expect(roundView(alternate)).toStrictEqual(roundView(original))
  expect(shop(alternate)).toBe(shop(original))
  for (const market of ['A', 'B'] as const) {
    const first = finish(original, market)
    const second = finish(alternate, market)
    expect(second.review.choices).toStrictEqual(first.review.choices)
    expect(second.review.pointsForgone).toBe(first.review.pointsForgone)
    expect(second.review.clueChanges).toStrictEqual(first.review.clueChanges)
    expect(second.totalFees).toBe(first.totalFees)
    expect(second.review.reconciledNet).toBeCloseTo(second.net, 9)
    if (world.a !== original.world.a) {
      expect(Math.abs(second.net - first.net)).toBe(20)
      expect(second.review.tradeSurprise - first.review.tradeSurprise).toBeCloseTo(second.net - first.net, 9)
    }
  }
}

it.each(examples)('isolates hidden information for $level seed $seed', example => {
  let round = inspect(createRound(example.level as Level, example.seed))
  const { world } = round
  for (let count = 0; count <= example.clues.length; count++) {
    expectSameGrades(round, { ...world, randomMarket: world.randomMarket === 'A' ? 'B' : 'A' })
    expectSameGrades(round, {
      ...world,
      a: [reverseOutcome(world.a[0]), ...world.a.slice(1)],
      b: [reverseOutcome(world.b[0]), ...world.b.slice(1)],
    })
    const history = world.history.slice()
    history[count] = reverseOutcome(history[count])
    expectSameGrades(round, { ...world, history })
    if (count === example.clues.length) break

    // The new information may affect later choices, never the purchase that exposed it.
    const opposite = buy({ ...round, world: { ...world, history } })
    round = buy(round)
    expect(roundView(opposite).clues).not.toEqual(roundView(round).clues)
    expect(finish(opposite, 'A').review.choices.slice(0, count + 1))
      .toEqual(finish(round, 'A').review.choices.slice(0, count + 1))
  }
})

it('reproduces the seeded result after duplicate actions, replay and a fresh start', () => {
  const start = () => inspect(createRound('second_clue', 26))
  const initial = start()
  const tap = { type: 'buy', step: initial.step } as const
  const paid = mainRoundReducer(initial, tap)
  expect(mainRoundReducer(paid, tap)).toBe(paid)
  const pick = { type: 'choose', market: 'A', step: paid.step } as const
  const settled = mainRoundReducer(paid, pick)
  expect(mainRoundReducer(settled, pick)).toBe(settled)
  const result = roundView(settled).result
  expect(result).toMatchObject({ totalFees: 3, net: -3 })
  const replay = mainRoundReducer(settled, { type: 'replay', step: settled.step })
  expect(mainRoundReducer(replay, tap)).toBe(replay)
  expect(roundView(replay)).toMatchObject({ totalFees: 0, clues: [] })
  expect(finish(buy(replay), 'A')).toStrictEqual(result)
  expect(finish(buy(start()), 'A')).toStrictEqual(result)
})

it('gives equal credit for tied picks and uses the stop-first replay rule', () => {
  const round = inspect(createRound('short_round', 0))
  for (const market of ['A', 'B'] as const) {
    const result = finish(round, market)
    expect(result.review.pointsForgone).toBe(0)
    expect(result.review.choices[0].bestActions).toEqual(['A', 'B'])
    expect(result.replay.strategies.find(row => row.rule === 'optimal'))
      .toMatchObject({ market: 'A', paid: 0, clues: 0 })
  }
})
