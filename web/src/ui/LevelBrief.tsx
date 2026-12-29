import type { Audit } from '../engine/audit'
import { levels, type Level } from '../engine/levels'

export function LevelBrief({ level }: { level: Level }) {
  const { trades, fees, question } = levels[level]
  return (
    <>
      <p><strong>{trades} trades</strong> · {fees.length === 1 ? 'Clue costs' : 'Clues cost'} {fees.map(fee =>
        fee === 1 ? '1 point' : fee + ' points'
      ).join(' then ')}</p>
      <p>{question}</p>
    </>
  )
}

const lessons: Record<Level, string> = {
  one_clue: 'A win points toward A and a loss toward B. You get to use that information for all ten trades.',
  short_round: 'A better pick helps on only five trades. The fee stays the same, so there are fewer chances to earn it back.',
  second_clue: 'After a first loss, a win can switch your pick from B to A. After a first win, either result leaves A ahead.',
  unlock: 'The first clue also gives you the chance to buy again after a loss. That extra option makes the first clue worth its price.',
}

export function LevelAnswer({ level, review }: { level: Level, review: Audit }) {
  const first = review.choices[0].clue
  if (!first) return null
  return (
    <section className="panel mt-4">
      <h3>{levels[level].question}</h3>
      <p>{lessons[level]}</p>
      <p>The first clue was worth {first.gross.toFixed(2)} points on average before its {first.fee}-point fee.</p>
    </section>
  )
}
