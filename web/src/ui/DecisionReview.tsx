import type { Audit } from '../engine/audit'
import type { Action } from '../engine/decision'

function points(value: number) {
  const rounded = value.toFixed(2)
  if (rounded === '-0.00' || rounded === '0.00') return '0.00'
  return value > 0 ? '+' + rounded : rounded
}

function actionName(action: Action) {
  return action === 'buy' ? 'Buy a clue' : 'Choose ' + action
}

type Choice = Audit['choices'][number]

function percent(probability: number) {
  return (probability * 100).toFixed(2) + '%'
}

function nextPick(outlook: Choice['outlook'], clue: NonNullable<Choice['clue']>) {
  const { afterWin, afterLoss } = clue
  if (!outlook.leader) {
    return `A first win would favor ${afterWin.leader}. A first loss would favor ${afterLoss.leader}.`
  }
  if (afterWin.leader === afterLoss.leader) {
    return `Another win would keep ${afterWin.leader} ahead. Even a loss would leave ${afterLoss.leader} ahead at ${percent(afterLoss.probability)}.`
  }
  return `A win would switch the pick to ${afterWin.leader} (${percent(afterWin.probability)}). Another loss would keep ${afterLoss.leader} ahead (${percent(afterLoss.probability)}).`
}

function TurningPoint({ choice }: { choice: Choice }) {
  const { visible, outlook, clue } = choice
  const evidence = Array.from(visible, result => result === 'W' ? 'a win' : 'a loss').join(' then ')
  return (
    <>
      <p>{outlook.leader
        ? `After ${evidence} in A, Market ${outlook.leader} had a ${percent(outlook.probability)} chance of being the one where everyone trades at random.`
        : 'Buy and sell counts alone left A and B equally likely.'}</p>
      {clue && (
        <>
          <p>{nextPick(outlook, clue)}</p>
          <p>Clue value before this fee · {clue.gross.toFixed(2)} points</p>
          <p>Clue fee · {clue.fee} {clue.fee === 1 ? 'point' : 'points'}</p>
        </>
      )}
    </>
  )
}

export function DecisionReview({ review }: { review: Audit }) {
  const { bestStart, pointsForgone, clueSurprise, tradeSurprise, choices } = review
  return (
    <section className="audit">
      <small className="kicker">Decision quality</small>
      <h2>Your decisions</h2>
      <div className="panel finding">
        <h3>Points forgone · {pointsForgone.toFixed(2)}</h3>
        <p>{pointsForgone === 0
          ? 'Each choice gave you the best average score for what you knew then. A single round can still go differently.'
          : 'This is how much more you could have earned on average with the clues you had at each step. There’s no extra charge.'}</p>
      </div>
      <details className="my-4">
        <summary>Review each choice</summary>
        <p className="my-3">Expected value is the average return over many rounds with the same evidence. It includes future fees. Fees already paid are excluded.</p>
        <ol className="grid gap-3">
          {choices.map((choice, index) => (
            <li className="panel" key={index}>
              <small>Decision {index + 1} · Your action</small>
              <h3>{choice.action === 'buy' ? `Buy clue ${index + 1}` : actionName(choice.action)}</h3>
              <TurningPoint choice={choice} />
              <p>Best available · {choice.bestActions.map(actionName).join(' or ')} ({points(choice.best)})</p>
              <details>
                <summary aria-label={`Show the math for choice ${index + 1}`}>Show the math</summary>
                {choice.clue && (
                  <p>Gain from buying instead of stopping · {choice.clue.gross.toFixed(2)} − {choice.clue.fee} = {points(choice.clue.netGain)}</p>
                )}
                <p>Your choice · {points(choice.expected)}</p>
                <p>Points forgone · {choice.missed.toFixed(2)}</p>
                {choice.action === 'buy' && <p>Change after reveal · {points(review.clueChanges[index])}</p>}
              </details>
            </li>
          ))}
        </ol>
      </details>
      <h3>From expected value to final score</h3>
      <dl className="my-3 grid gap-2 [&>div]:flex [&>div]:justify-between">
        <div><dt>Best starting value</dt><dd>{points(bestStart)}</dd></div>
        <div><dt>Subtract points forgone</dt><dd>{points(-pointsForgone)}</dd></div>
        <div><dt>Clue surprise</dt><dd>{points(clueSurprise)}</dd></div>
        <div><dt>Trade surprise</dt><dd>{points(tradeSurprise)}</dd></div>
        <div><dt>Final score</dt><dd>{points(review.reconciledNet)}</dd></div>
      </dl>
      <p className="reconcile">Net = best start − points forgone + clue surprise + trade surprise</p>
      <p>Clue surprise shows how much better or worse the news was than expected. Trade surprise compares your actual trading profit with the forecast when you picked a market. Clue fees are already included in the calculation. Values are rounded only for display.</p>
    </section>
  )
}
