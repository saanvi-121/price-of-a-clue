import { decision, type Action, type Decision } from './decision'
import type { Market } from './world'

function marketOutlook({ probabilityARandom, values }: Decision) {
  if (values.A === values.B) return { leader: null, probability: probabilityARandom }
  const leader: Market = values.A > values.B ? 'A' : 'B'
  return { leader, probability: leader === 'A' ? probabilityARandom : 1 - probabilityARandom }
}

function gradeChoice(trades: number, fees: readonly number[], visible: string, action: Action) {
  const current = decision(trades, fees, visible)
  const { values, pointsForgone, optimalActions } = current
  const expected = values[action]
  const missed = pointsForgone[action]
  if (expected === undefined || missed === undefined) throw new RangeError('Unavailable action')
  const stop = Math.max(values.A, values.B)
  const fee = fees[visible.length]
  // Compare buying with stopping now. The engine has already deducted the next fee.
  const clue = values.buy === undefined ? null : {
    fee,
    gross: Math.max(0, values.buy + fee - stop),
    netGain: values.buy - stop,
    afterWin: marketOutlook(decision(trades, fees, visible + 'W')),
    afterLoss: marketOutlook(decision(trades, fees, visible + 'L')),
  }
  return {
    action, visible, expected, missed,
    outlook: marketOutlook(current), clue,
    best: Math.max(...Object.values(values)),
    bestActions: optimalActions,
  }
}

export function audit(trades: number, fees: readonly number[], history: string, market: Market, gross: number) {
  if (history.length > fees.length) throw new RangeError('History exceeds available clues')
  const choices = Array.from(history, (_, index) =>
    gradeChoice(trades, fees, history.slice(0, index), 'buy'),
  )
  const commitment = gradeChoice(trades, fees, history, market)
  choices.push(commitment)

  // Buying already includes the fee. Add it back to isolate the news in each reveal.
  const clueChanges = choices.slice(0, -1).map((choice, index) =>
    choices[index + 1].best - (choice.expected + fees[index]),
  )
  const bestStart = choices[0].best
  const pointsForgone = choices.reduce((sum, choice) => sum + choice.missed, 0)
  const clueSurprise = clueChanges.reduce((sum, change) => sum + change, 0)
  const tradeSurprise = gross - commitment.expected
  return {
    choices, clueChanges, bestStart, pointsForgone, clueSurprise, tradeSurprise,
    reconciledNet: bestStart - pointsForgone + clueSurprise + tradeSurprise,
  }
}

export type Audit = ReturnType<typeof audit>
