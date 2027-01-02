import { useRef, useState, type MouseEvent } from 'react'
import { generateSpreadWorld, quotes, settleSpread, type Commitment } from '../engine/spread'
import { challengeLink } from '../lib/challenge'
import { ShareRound } from './ShareRound'
import { SpreadReview } from './SpreadReview'
import { signed } from './DealerTable'
import { focusOnMount } from './focus'

type Props = { seed: number; onHome: () => void; onNew: () => void }

export function SpreadRound({ seed, onHome, onNew }: Props) {
  const [world] = useState(() => generateSpreadWorld(seed))
  const [purchased, setPurchased] = useState(false)
  const [result, setResult] = useState<ReturnType<typeof settleSpread> | null>(null)
  const { opportunities, fee } = world.model
  const link = challengeLink(window.location.origin, { version: 2, level: 'spread', seed })
  const lastTap = useRef<MouseEvent | null>(null)

  // The receipt or result may put another button under the second tap.
  function guardTap(event: MouseEvent) {
    if (!event.detail || !(event.target instanceof Element) || !event.target.closest('button')) return
    const last = lastTap.current
    if (last && event.timeStamp - last.timeStamp < 400 &&
        Math.hypot(event.clientX - last.clientX, event.clientY - last.clientY) < 24) {
      event.stopPropagation()
      event.preventDefault()
      return
    }
    lastTap.current = event
  }

  function commit(action: Commitment) {
    setResult(previous => previous ?? settleSpread(world, action, purchased))
  }

  return (
    <main className={result ? 'practice spread' : 'practice arena spread'} onClickCapture={guardTap}>
      <small className="kicker">Chapter V</small>
      <header>
        <h1 key={result ? 'settled' : 'play'} ref={focusOnMount} tabIndex={-1}>Set the Spread</h1>
        <button className="quiet" onClick={onHome}>Back to start</button>
      </header>
      {result ? (
        <section>
          <small>Round settled · Seed {seed}</small>
          <h2 ref={focusOnMount} tabIndex={-1}>
            {result.action === 'sit out' ? 'You sat out' : `Market ${result.action[0]} · ${result.action.slice(2)} quote`}
            {' · '}{signed(result.net)} {Math.abs(result.net) === 1 ? 'point' : 'points'}
          </h2>
          <dl className="ledger">
            <div><dt>Opportunities</dt><dd>{opportunities}</dd></div>
            <div><dt>Fills</dt><dd>{result.fills}</dd></div>
            <div><dt>Gross trading profit</dt><dd>{signed(result.gross)}</dd></div>
            <div><dt>Clue fee</dt><dd>{result.totalFees}</dd></div>
            <div><dt>Net score</dt><dd>{result.gross} − {result.totalFees} = {result.net}</dd></div>
          </dl>
          {result.fills === 0 && <p>No trades filled. {purchased && 'You still pay for the clue.'}</p>}
          <SpreadReview action={result.action} evidence={purchased ? world.clue : ''} />
          <div className="actions mt-4">
            <button onClick={() => {
              setPurchased(false)
              setResult(null)
            }}>Replay this round</button>
            <button className="secondary" onClick={onNew}>New round</button>
          </div>
        </section>
      ) : (
        <>
          <div className="brief">
            <p>{opportunities} opportunities · One optional clue</p>
            <p>A tight quote always trades. A wide quote earns more on a win, but fewer customers accept it.</p>
          </div>
          <div className="arena-grid">
            <section>
              <h2>Read the markets</h2>
              <p>Market A has a 2 in 3 chance of being the random market, where customers pick sides by chance.
                In the other market, 40% know the final value and always trade against you for a profit.</p>
              <h2>One past trade in A</h2>
              <p className="mb-4">A customer {world.history.buys ? 'bought from you at 102' : 'sold to you at 98'}.
                Reveal the final value to see how you did. The past result never scores. The fee applies even with no trades.</p>
              {purchased ? (
                <div className="receipt" tabIndex={-1} ref={focusOnMount}>
                  <strong>Clue paid · {fee} point</strong>
                  <p>Final value {world.history.value} · You {world.clue === 'W' ? 'won 12' : 'lost 8'} points on that trade.</p>
                </div>
              ) : (
                <button className="offer" onClick={() => setPurchased(true)}>Buy clue · {fee} point</button>
              )}
            </section>
            <section>
              <h2>Post a quote</h2>
              <p className="mb-4">You buy at the bid and sell at the ask. Each accepted quote is a fill. Pick one market and quote for all {opportunities} opportunities.
                {!purchased && ' Choosing now skips the clue.'}</p>
              {(['tight', 'wide'] as const).map(quote => (
                <div className="quote" key={quote}>
                  <h3>{quote === 'tight' ? 'Tight' : 'Wide'} <strong>Bid {quotes[quote].bid} · Ask {quotes[quote].ask}</strong></h3>
                  <p>{quote === 'tight' ? 'Every customer trades. Win 12 or lose 8.' :
                    'On average, 1 in 4 random orders fill. Win 16, lose 4 or earn 0 on a missed trade.'}</p>
                  <div className="actions">
                    {(['A', 'B'] as const).map(market => (
                      <button key={market} aria-label={`Market ${market} ${quote}`}
                        onClick={() => commit(`${market} ${quote}`)}>Market {market}</button>
                    ))}
                  </div>
                </div>
              ))}
              <button className="secondary" onClick={() => commit('sit out')}>Sit out</button>
              <p className="mt-2">No trading profit. {purchased ? 'You still pay the 1-point fee.' : 'No fee if you skip the clue.'}</p>
            </section>
          </div>
        </>
      )}
      <ShareRound key={result ? 'result' : 'play'} link={link} />
    </main>
  )
}
