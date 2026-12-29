import { useEffect, useRef, type ReactNode } from 'react'
import type { RoundView } from '../game/round'
import { DecisionReview } from './DecisionReview'
import { ParallelReplay } from './ParallelReplay'
import { DealerTable, signed } from './DealerTable'
import { useCue } from './Sound'

type Props = { result: NonNullable<RoundView['result']>, children?: ReactNode }

export function RoundResult({ result, children }: Props) {
  const { market, trades, wins, losses, gross, totalFees, net, outcome } = result
  const played = useRef(false)
  const cue = useCue()
  useEffect(() => {
    if (!played.current) cue('chime')
    played.current = true
  }, [cue])

  return (
    <>
      <div className="review-grid">
        <DecisionReview review={result.review} />
        <section className="settlement">
          <small className="kicker">Realized net score</small>
          <h2 className={'score ' + outcome.toLowerCase()}>{outcome} · {signed(net)} points</h2>
          <p>Market {market} locked in for {trades.length} trades</p>
          <div className="ledger">
            <p>{wins} {wins === 1 ? 'win' : 'wins'} × 12 − {losses} {losses === 1 ? 'loss' : 'losses'} × 8</p>
            <p>Gross trading profit · {signed(gross)} points</p>
            <p>Fees paid · {totalFees} points</p>
            <strong>Net score · {gross} − {totalFees} = {signed(net)} points</strong>
          </div>
          <details>
            <summary>See all {trades.length} trades in Market {market}</summary>
            <DealerTable trades={trades} />
          </details>
          <h2>Inside the markets</h2>
          <p>In Market {result.randomMarket}, every customer chose at random.</p>
          <p className="mt-2">In Market {result.mixedMarket}, each customer had a 40% chance of knowing the final value before trading.</p>
          {children}
        </section>
      </div>
      <ParallelReplay replay={result.replay} />
    </>
  )
}
