import { useState } from 'react'
import type { Replay } from '../engine/replay'
import { Folder } from './Dossiers'
import { useCue } from './Sound'
import { signed } from './DealerTable'

const names = { free: 'Free', one: 'One clue', all: 'All clues', optimal: 'Optimal' }

function ReplayChart({ replay }: { replay: Replay }) {
  const count = replay.A.trades.length
  const [through, setThrough] = useState(count)
  // Read the original settlement rows. Both paths start at the same paid fee.
  const paths = [replay.A, replay.B].map(row => {
    let running = -row.totalFees
    const trail = row.trades.map(t => running += t.dealer)
    return { market: row.market, trail, value: trail[through - 1] }
  })
  const extent = Math.max(1, ...paths.flatMap(path => path.trail.map(Math.abs)))
  const label = paths.map(p => p.market + ' ' + signed(p.value) + ' net points').join(', ')
  return (
    <div className="replay-chart">
      <label htmlFor="through">Net points through trade {through} of {count}</label>
      <input id="through" type="range" min="1" max={count} value={through}
        aria-valuetext={`Trade ${through} of ${count}. ${label}`}
        onChange={event => setThrough(event.currentTarget.valueAsNumber)} />
      {paths.map(({ market, value }) => (
        <div className="chart-row" key={market}>
          <span>{market}</span>
          <div aria-hidden="true">
            <i style={{ width: Math.abs(value) * 50 / extent + '%', [value < 0 ? 'right' : 'left']: '50%' }} />
          </div>
          <strong>{signed(value)} pts</strong>
        </div>
      ))}
    </div>
  )
}

export function ParallelReplay({ replay }: { replay: Replay }) {
  const cue = useCue()
  const [open, setOpen] = useState(false)
  const { A, B, picked, strategies } = replay

  return (
    <section className="comparison">
      <small className="kicker">Parallel replay</small>
      <button className="secondary w-full" aria-expanded={open} onClick={() => {
        cue('turn')
        setOpen(!open)
      }}>
        {open ? 'Close parallel replay' : 'Compare both markets and strategies'}
      </button>
      {open && (
        <>
          <h2>Same clues, different market</h2>
          <p>Both scores use the {A.totalFees} points you spent on clues. Only your market choice changes.</p>
          <div className="actions replay-pair">
            {[A, B].map(result => (
              <div key={result.market} className={result.market === picked ? 'picked' : ''}>
                <Folder market={result.market} />
                <h3>Market {result.market}</h3>
                <p>{result.market === picked ? 'Your pick' : 'Other market'}</p>
                <strong>{signed(result.net)} net points</strong>
                <p>{signed(result.gross)} before fees</p>
                <p>{result.outcome} · {result.wins}W / {result.losses}L</p>
              </div>
            ))}
          </div>
          <ReplayChart replay={replay} />
          <details>
            <summary>Compare trades side by side</summary>
            <table>
              <caption>Dealer points before fees</caption>
              <thead><tr><th>Trade</th><th>Market A</th><th>Market B</th></tr></thead>
              <tbody>
                {A.trades.map((trade, index) => (
                  <tr key={index}>
                    <th scope="row">{index + 1}</th>
                    <td>{signed(trade.dealer)}</td>
                    <td>{signed(B.trades[index].dealer)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
          <h2>Same round, different strategies</h2>
          <p>Each strategy pays for its own clues and picks a market using only what it learned. A wins a tie between markets.</p>
          <table>
            <caption>Results for this round</caption>
            <thead><tr><th>Strategy</th><th>Pick</th><th>Clues</th><th>Fees</th><th>Net</th></tr></thead>
            <tbody>
              {strategies.map(({ rule, market, clues, paid, net }) => (
                <tr key={rule}>
                  <th scope="row">{names[rule]}</th>
                  <td>{market}</td><td>{clues}</td><td>{paid}</td><td>{signed(net)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3">Optimal buys another clue only when it improves the expected score after fees. Another strategy can earn more in a single round.</p>
        </>
      )}
    </section>
  )
}
