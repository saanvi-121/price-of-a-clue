import type { PlayerView } from '../game/playerView'

export function OrderHistory({ history, dealerIntro = false }: { history: PlayerView, dealerIntro?: boolean }) {
  const Heading = dealerIntro ? 'h2' : 'h3'
  return (
    <div className="orders">
      <Heading>Market A · 1,000 past customer orders</Heading>
      {dealerIntro && <p className="mb-3">You’re the dealer. When a customer buys, you sell. When they sell, you buy.</p>}
      <p className="counts">{history.buys} buys · {history.sells} sells</p>
      <p>First five orders — {history.directions.slice(0, 5).join(', ')}</p>
      <details>
        <summary>All 1,000 orders</summary>
        <div className="max-h-36 overflow-auto" role="region" aria-label="Market A order directions" tabIndex={0}>
          {history.directions.join(', ')}
        </div>
      </details>
    </div>
  )
}
