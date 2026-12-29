import { useCallback, useRef, useState, type Ref } from 'react'
import { Envelope } from './Envelope'
import type { Trade } from '../engine/world'
import type { RoundAction, RoundView } from '../game/round'

type Props = {
  view: RoundView
  dispatch: (action: RoundAction) => void
}

function points(price: number) {
  return price === 1 ? '1 point' : `${price} points`
}

function DealerClue({ trade, number, ref }: { trade: Trade, number: number, ref?: Ref<HTMLElement> }) {
  const { side, price, value, dealer } = trade
  return (
    <article className="panel evidence" tabIndex={-1} ref={ref} aria-label={`Clue ${number}, Market A trade ${number}`}>
      <h3>Market A · Trade {number}</h3>
      <p>{side === 'buy'
        ? `The customer bought from you. You sold for ${price} points.`
        : `The customer sold to you. You paid ${price} points.`}</p>
      <p>Final value · {value} points</p>
      <strong>{dealer > 0 ? `You won ${dealer} points` : `You lost ${-dealer} points`}</strong>
    </article>
  )
}

function Receipt({ number, price, total, trade, settled, focus }: {
  number: number
  price: number
  total: number
  trade: Trade
  settled: boolean
  focus: Ref<HTMLElement>
}) {
  const [revealing, setRevealing] = useState(() => !settled &&
    typeof HTMLDialogElement !== 'undefined' && typeof HTMLDialogElement.prototype.showModal === 'function' &&
    !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  const finish = useCallback(() => setRevealing(false), [])
  return (
    <div className="grid gap-2">
      <button className="offer" disabled>Clue {number} · Paid {points(price)}</button>
      {revealing && !settled
        ? <Envelope number={number} cost={points(price)} total={points(total)} onReturn={finish}>
            <DealerClue trade={trade} number={number} />
          </Envelope>
        : <DealerClue ref={settled ? undefined : focus} trade={trade} number={number} />}
    </div>
  )
}

export function CluePurchase({ view, dispatch }: Props) {
  const { step, paid, nextPrice, totalFees } = view
  const pointerPurchase = useRef(false)
  const focusReveal = useCallback((card: HTMLElement | null) => {
    // Scrolling on a tap can move a second purchase or market choice under the finger.
    card?.focus({ preventScroll: pointerPurchase.current })
  }, [])
  return (
    <section className="grid gap-3">
      {view.result
        ? paid.length > 0 && <h2>Purchased clues</h2>
        : <h2 className="fees" aria-live="polite">Fees paid · {points(totalFees)}</h2>}
      {/* Keep the purchased row in place so a second tap cannot hit the next offer. */}
      <div className="grid gap-3 empty:hidden" aria-live="polite">
        {paid.map((price, index) => (
          <Receipt key={index} number={index + 1} price={price} total={totalFees}
            trade={view.clues[index]} settled={!!view.result} focus={focusReveal} />
        ))}
      </div>
      {nextPrice !== null && (
        <button className="offer" key={step} onClick={event => {
          pointerPurchase.current = event.detail > 0
          dispatch({ type: 'buy', step })
        }}>
          Buy clue {paid.length + 1} · {points(nextPrice)}
        </button>
      )}
    </section>
  )
}
