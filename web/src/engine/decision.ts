const tolerance = 1e-9
const randomWin = 0.5
const mixedWin = 0.3

type ActionValues = { A: number; B: number; buy?: number }
export type Action = keyof ActionValues

export type Decision = {
  probabilityARandom: number
  values: ActionValues
  optimalActions: Action[]
  pointsForgone: ActionValues
}

// Equal prior odds let us cancel the common prior from both likelihoods.
export function belief(history: string): number {
  if (/[^WL]/.test(history)) throw new RangeError('Expected dealer wins (W) or losses (L)')
  const wins = history.split('W').length - 1
  const losses = history.length - wins
  const random = randomWin ** history.length
  const mixed = mixedWin ** wins * (1 - mixedWin) ** losses
  return random / (random + mixed)
}

export function decision(trades: number, fees: readonly number[], history = ''): Decision {
  if (!Number.isInteger(trades) || trades < 1) throw new RangeError('Invalid trade count')
  if (fees.length > 2 || fees.some(fee => !Number.isFinite(fee) || fee < 0)) {
    throw new RangeError('Expected at most two nonnegative clue fees')
  }
  if (history.length > fees.length) throw new RangeError('History exceeds available clues')

  function evaluate(visible: string) {
    const probabilityARandom = belief(visible)
    const a = 2 * trades * (2 * probabilityARandom - 1)
    const values: ActionValues = { A: a, B: -a }

    // Each branch takes its best remaining choice. Earlier fees are already paid.
    if (visible.length < fees.length) {
      const winChance = probabilityARandom * randomWin + (1 - probabilityARandom) * mixedWin
      const afterWin = evaluate(visible + 'W').best
      const afterLoss = evaluate(visible + 'L').best
      values.buy = winChance * afterWin + (1 - winChance) * afterLoss - fees[visible.length]
    }
    return { probabilityARandom, values, best: Math.max(...Object.values(values)) }
  }

  const { probabilityARandom, values, best } = evaluate(history)
  const optimalActions: Action[] = []
  function gap(action: Action, value: number) {
    const difference = best - value
    if (difference > tolerance) return difference
    optimalActions.push(action)
    return 0
  }

  // Prefer stopping on a tie, with A first, while accepting every tied action.
  const pointsForgone: ActionValues = { A: gap('A', values.A), B: gap('B', values.B) }
  if (values.buy !== undefined) pointsForgone.buy = gap('buy', values.buy)
  return { probabilityARandom, values, optimalActions, pointsForgone }
}
