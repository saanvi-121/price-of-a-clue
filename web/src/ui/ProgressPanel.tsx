import { useEffect, useRef, useState } from 'react'
import { levelOrder, levels } from '../engine/levels'
import type { Progress } from '../lib/progress'
import { signed } from './DealerTable'

export function ProgressPanel({ progress }: { progress: Progress }) {
  const [{ rows, completed, firstAttempts, firstNet, warning }, setSnapshot] = useState(progress.read)
  const heading = useRef<HTMLHeadingElement>(null)
  const [confirming, setConfirming] = useState(false)
  function closeConfirmation() {
    setConfirming(false)
    heading.current?.focus()
  }

  useEffect(() => {
    function update() { setSnapshot(progress.read()) }
    window.addEventListener('storage', update)
    return () => window.removeEventListener('storage', update)
  }, [progress])

  return (
    <section className="practice mx-auto mt-6">
      <h2 id="progress-title" ref={heading} tabIndex={-1}>Your progress</h2>
      <p>Levels completed · {completed.length} of {levelOrder.length}</p>
      {completed.length > 0 && <p>{completed.map(level => levels[level].title).join(' · ')}</p>}
      <p>First attempts · {firstAttempts} · {signed(firstNet)} net points</p>
      <p className="my-3">Chapters I–IV track your first score for each level and seed. Chapter V scores stay on the result screen. Practice is separate. History stays in this browser. Private tabs may forget it when you close them.</p>
      {warning && <p role="status">{warning}</p>}
      {rows.length > 0 && (
        <details className="my-3">
          <summary>Completion history ({rows.length})</summary>
          <table>
            <caption>Newest scores first</caption>
            <thead><tr><th>Round</th><th>Attempt</th><th>Net</th></tr></thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index}>
                  <th scope="row">{row.practice ? 'Practice' : levels[row.level].title}</th>
                  <td>{row.kind}</td>
                  <td>{signed(row.net)}</td>
                </tr>
              )).reverse()}
            </tbody>
          </table>
        </details>
      )}
      {(rows.length > 0 || warning) && (confirming ? (
        <div className="panel">
          <p id="delete-question">Delete all level and practice history in this browser?</p>
          <div className="actions">
            <button autoFocus aria-describedby="delete-question" className="secondary" onClick={closeConfirmation}>Cancel</button>
            <button onClick={() => {
              setSnapshot(progress.clear())
              closeConfirmation()
            }}>Delete history</button>
          </div>
        </div>
      ) : <button className="quiet" onClick={() => setConfirming(true)}>Clear progress</button>)}
    </section>
  )
}
