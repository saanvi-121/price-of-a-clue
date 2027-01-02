import { spreadReview, type Commitment } from '../engine/spread'

type Props = { action: Commitment; evidence: '' | 'W' | 'L' }

export function SpreadReview({ action, evidence }: Props) {
  const review = spreadReview(action, evidence)
  const { after } = review
  return (
    <section className="mt-6 grid gap-3" aria-label="Decision review">
      <small className="kicker">Decision review</small>
      <div className="panel finding">
        <h3>Expected points forgone · {review.pointsForgone.toFixed(2)}</h3>
        <p>This measures what you gave up on average with the information you had.
          Your actual score above depends on fills and settlements. No extra points are deducted.</p>
      </div>
      <h3>Before the clue</h3>
      <p>Best immediate choice · Market {review.immediateAction} ({review.bestImmediate.toFixed(2)} expected points).
        Buying and choosing the best quote averages {review.buy.toFixed(2)} after the fee.</p>
      <p>The clue adds <strong>{review.grossGain.toFixed(2)} points before the fee</strong> and
        {' '}<strong>{review.netGain.toFixed(2)} points after the 1-point fee</strong>.</p>
      <p>Your choice · {evidence ? 'Buy the clue' : action} ({review.firstValue.toFixed(2)} expected).
        Points forgone · {review.firstGap.toFixed(2)}</p>
      {after && (
        <>
          <h3>After the dealer {evidence === 'W' ? 'win' : 'loss'}</h3>
          <p>Market A had a {(100 * after.probabilityARandom).toFixed(1)}% chance of being random.
            Best choice · Market {after.best} ({after.bestValue.toFixed(2)} expected points after the fee).</p>
          <p>Your choice · {action} ({after.chosenValue.toFixed(2)} expected).
            Points forgone · {review.finalGap.toFixed(2)}</p>
        </>
      )}
      <h3>Why the quote changes</h3>
      <p>Market A leads either way. A win makes random customers more likely, so a tight quote earns more by filling every order.
        After a loss, informed customers are more likely. A wide quote cuts each loss from 8 to 4, enough to offset the missed trades.</p>
    </section>
  )
}
