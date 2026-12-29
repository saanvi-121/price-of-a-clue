import { Dossiers } from './Dossiers'
import { focusOnMount } from './focus'
import { OrderHistory } from './OrderHistory'
import { DealerTable, signed } from './DealerTable'
import type { Market } from '../engine/world'
import type { PlayerView } from '../game/playerView'
import type { PracticeResult } from '../game/practice'

type ChoiceProps = {
  history: PlayerView
  onChoose: (market: Market) => void
}

export function MarketChoice({ history, onChoose }: ChoiceProps) {
  return (
    <section>
      <h2 ref={focusOnMount} tabIndex={-1}>Choose one market</h2>
      <p className="intro">Your choice applies to all 10 trades. Clues are off in practice. Practice scores stay separate from level scores.</p>
      <OrderHistory history={history} />
      <p className="my-4">In one market everyone trades at random. In the other, some customers know the final value.</p>
      <Dossiers practice onChoose={onChoose} />
    </section>
  )
}

type SummaryProps = {
  result: PracticeResult
  onReplay: () => void
  onNew: () => void
}

export function PracticeSummary({ result, onReplay, onNew }: SummaryProps) {
  const { market, seed, trades, total, wins, losses } = result
  return (
    <section>
      <h2 ref={focusOnMount} tabIndex={-1}>
        {result.outcome} · <span>Market {market} · {signed(total)} points</span>
      </h2>
      <p>{wins} wins × 12 − {losses} losses × 8 = {signed(total)}</p>
      <p className="my-3">Seed {seed} · Play again to try either market with the same trades.</p>
      <div className="actions">
        <button onClick={onReplay}>Play again</button>
        <button className="secondary" onClick={onNew}>New round</button>
      </div>
      <DealerTable trades={trades} />
    </section>
  )
}
