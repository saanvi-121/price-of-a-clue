import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { useCue } from './Sound'

type Props = {
  number: number
  cost: string
  total: string
  children: ReactNode
  onReturn: () => void
}

// A receipt has no dispatch function. Only the reducer can create a paid clue.
export function Envelope({ number, cost, total, children, onReturn }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const sheet = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState(number === 1 ? 'sealed' : 'fast')
  const play = useCue()
  const sounded = useRef(false)

  useLayoutEffect(() => {
    const modal = dialog.current
    if (!modal) return
    try {
      if (!modal.open) modal.showModal()
    } catch {
      onReturn()
      return
    }
    if (phase !== 'sealed') {
      sheet.current?.focus()
      if (!sounded.current && phase !== 'instant') {
        if (phase === 'unfold') play('wax')
        const timer = window.setTimeout(() => {
          sounded.current = true
          play('paper')
        }, phase === 'fast' ? 0 : 150)
        return () => window.clearTimeout(timer)
      }
    }
  }, [phase, play, onReturn])

  return (
    <dialog ref={dialog} className={'envelope ' + phase} aria-labelledby="letter-heading"
      onClose={onReturn}>
      <small>Market A · Clue {number}</small>
      <h2 id="letter-heading">{phase === 'sealed' ? 'Break the seal' : 'Evidence revealed'}</h2>
      <p>Paid {cost} · Total fees {total}</p>
      <div className="letter-stage">
        {number === 1 && <button className="wax" disabled={phase !== 'sealed'}
          aria-label="Break the wax seal" onClick={() => setPhase('unfold')}>
          <img src="/art/envelope.webp" width="960" height="640" alt="" />
        </button>}
        {phase !== 'sealed' && <div className="slip" tabIndex={-1} ref={sheet}>{children}</div>}
      </div>
      {phase === 'sealed'
        ? <button className="quiet" onClick={() => setPhase('instant')}>Skip reveal</button>
        : <button onClick={() => dialog.current?.close()}>Return to the round</button>}
    </dialog>
  )
}
