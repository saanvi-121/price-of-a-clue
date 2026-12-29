import type { Trade } from '../engine/world'

export function signed(points: number) {
  return points > 0 ? '+' + points : String(points)
}

function DealerRow({ trade, number }: { trade: Trade, number: number }) {
  const { side, price, value, dealer } = trade
  return (
    <tr>
      <th scope="row">{number}</th>
      <td>{side === 'buy' ? 'Buys' : 'Sells'} at {price}</td>
      <td>{value}</td>
      <td>{dealer > 0 ? 'Win' : 'Loss'} {signed(dealer)}</td>
    </tr>
  )
}

export function DealerTable({ trades }: { trades: readonly Trade[] }) {
  return (
    <table>
      <caption>Dealer breakdown</caption>
      <thead><tr><th>#</th><th>Customer</th><th>Value</th><th>Dealer</th></tr></thead>
      <tbody>
        {trades.map((trade, index) => <DealerRow key={index} number={index + 1} trade={trade} />)}
      </tbody>
    </table>
  )
}
