import { stream, type Market } from './world'

export type SpreadModel = Readonly<{
  opportunities: number
  prior: number
  informed: number
  wideFill: number
  fee: number
}>
export const spreadModel: SpreadModel = Object.freeze({
  opportunities: 30, prior: 2 / 3, informed: 0.4, wideFill: 0.25, fee: 1,
})

export const quotes = { tight: { bid: 98, ask: 102 }, wide: { bid: 94, ask: 106 } } as const
type Quote = keyof typeof quotes
export type Commitment = 'sit out' | `${Market} ${Quote}`
type Action = Commitment | 'buy'
type Evidence = '' | 'W' | 'L'
type Values = Record<Commitment, number> & { buy?: number }
const tolerance = 1e-9

function validate(m: SpreadModel) {
  if (!Number.isSafeInteger(m.opportunities) || m.opportunities < 1 ||
      !Number.isFinite(m.fee) || m.fee < 0 ||
      ![m.prior, m.informed, m.wideFill].every(x => x >= 0 && x <= 1)) {
    throw new RangeError('Invalid spread parameters')
  }
}

function commitments(m: SpreadModel, p: number): Values {
  function gross(x: number, quote: Quote) {
    const halfSpread = quotes[quote].ask - 100
    const fill = quote === 'tight' ? 1 : m.wideFill
    return m.opportunities * ((1 - x) * fill * halfSpread + x * (halfSpread - 10))
  }
  const a = (1 - p) * m.informed
  const b = p * m.informed
  return {
    'sit out': 0,
    'A tight': gross(a, 'tight'), 'A wide': gross(a, 'wide'),
    'B tight': gross(b, 'tight'), 'B wide': gross(b, 'wide'),
  }
}

// Values are expected final scores, including any sunk fee on revealed branches.
export function spreadDecision(evidence: Evidence = '', m = spreadModel) {
  validate(m)
  const win = (m.prior + (1 - m.prior) * (1 - m.informed)) / 2
  function posterior(probability: number) {
    return m.prior / 2 / probability
  }
  const probability = evidence === '' ? 1 : evidence === 'W' ? win : 1 - win
  if (!probability) throw new RangeError('Impossible clue')
  const probabilityARandom = evidence === '' ? m.prior : posterior(probability)
  const values = commitments(m, probabilityARandom)
  if (evidence === '') {
    const weighted = (q: number) => q === 0 ? 0 :
      q * Math.max(...Object.values(commitments(m, posterior(q))))
    values.buy = weighted(win) + weighted(1 - win) - m.fee
  } else {
    for (const action of Object.keys(values) as Commitment[]) values[action] -= m.fee
  }
  const best = Math.max(...Object.values(values))
  // Insertion order prefers immediate commitment, then sitting out, A and tight.
  const optimalActions = Object.entries(values)
    .filter(([, value]) => best - value <= tolerance)
    .map(([action]) => action as Action)
  return { probability, probabilityARandom, values, optimalActions, preferred: optimalActions[0] }
}

export function generateSpreadWorld(seed: number, model = spreadModel) {
  validate(model)
  const draw = stream(seed)
  const randomMarket: Market = draw() < model.prior ? 'A' : 'B'
  // One historical A order, then A and B futures. Always consume four draws.
  function opportunity(market: Market) {
    const high = draw() < 0.5
    const informed = draw() < model.informed && market !== randomMarket
    const randomBuy = draw() < 0.5
    const wideFill = draw() < model.wideFill || informed
    const buys = informed ? high : randomBuy
    return Object.freeze({ buys, value: high ? 110 : 90, wideFill })
  }
  const history = opportunity('A')
  const clue: Evidence = history.buys === (history.value === 110) ? 'L' : 'W'
  const future = (market: Market) =>
    Object.freeze(Array.from({ length: model.opportunities }, () => opportunity(market)))
  return Object.freeze({
    seed, model: Object.freeze({ ...model }), randomMarket, history, clue,
    A: future('A'), B: future('B'),
  })
}

export type SpreadWorld = ReturnType<typeof generateSpreadWorld>

export function settleSpread(world: SpreadWorld, action: Commitment, purchased: boolean) {
  const totalFees = purchased ? world.model.fee : 0
  const trades = []
  if (action !== 'sit out') {
    const [market, quote] = action.split(' ') as [Market, Quote]
    const { bid, ask } = quotes[quote]
    for (const order of world[market]) {
      const filled = quote === 'tight' || order.wideFill
      const price = order.buys ? ask : bid
      const dealer = !filled ? 0 : order.buys ? price - order.value : order.value - price
      trades.push({ ...order, filled, price, dealer })
    }
  }
  const gross = trades.reduce((sum, trade) => sum + trade.dealer, 0)
  const fills = trades.filter(trade => trade.filled).length
  return { action, trades, fills, gross, totalFees, net: gross - totalFees }
}

// The review has no access to the seed, hidden clue, fills or trading profit.
export function spreadReview(action: Commitment, evidence: Evidence) {
  const start = spreadDecision()
  const { buy, ...immediate } = start.values
  if (buy === undefined) throw new Error('Missing initial purchase value')
  const bestImmediate = Math.max(...Object.values(immediate))
  const immediateAction = (Object.keys(immediate) as Commitment[])
    .find(key => bestImmediate - immediate[key] <= tolerance)!
  const gap = (difference: number) => difference > tolerance ? difference : 0
  const firstValue = evidence ? buy : immediate[action]
  const firstGap = gap(Math.max(bestImmediate, buy) - firstValue)
  const branch = evidence ? spreadDecision(evidence) : null
  const bestAfter = branch ? Math.max(...Object.values(branch.values)) : null
  const finalGap = branch && bestAfter !== null ? gap(bestAfter - branch.values[action]) : 0
  return {
    bestImmediate, immediateAction, buy, firstValue, firstGap, finalGap,
    grossGain: buy + spreadModel.fee - bestImmediate, netGain: buy - bestImmediate,
    pointsForgone: firstGap + finalGap,
    after: branch && {
      best: branch.preferred, bestValue: bestAfter!, chosenValue: branch.values[action],
      probabilityARandom: branch.probabilityARandom,
    },
  }
}
