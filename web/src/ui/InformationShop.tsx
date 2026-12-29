import { chapter } from './chapter'
import { Dossiers } from './Dossiers'
import { useEffect, useRef, type MouseEvent } from 'react'
import { levelOrder, levels, type Level } from '../engine/levels'
import { LevelAnswer, LevelBrief } from './LevelBrief'
import type { RoundAction, RoundView } from '../game/round'
import { CluePurchase } from './CluePurchase'
import { RoundResult } from './RoundResult'
import { ShareRound } from './ShareRound'
import { signed } from './DealerTable'
import { OrderHistory } from './OrderHistory'

type Props = {
  invitation?: string
  view: RoundView
  dispatch: (action: RoundAction) => void
  onHome: () => void
  onPlay: (level: Level) => void
}

export function InformationShop({ invitation, view, dispatch, onHome, onPlay }: Props) {
  const next = levelOrder[levelOrder.indexOf(view.level) + 1]
  const heading = useRef<HTMLHeadingElement>(null)
  const lastTap = useRef<{ x: number, y: number, time: number } | null>(null)

  // Opening or closing a modal can put a different control under a second tap.
  function guardReceipt(event: MouseEvent) {
    if (!event.detail || !(event.target instanceof Element)) return
    // Inline evidence already keeps the paid row in place. After scrolling, a
    // different offer may legitimately occupy the same viewport coordinates.
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const last = lastTap.current
    const { clientX: x, clientY: y, timeStamp: time } = event
    if (last && time - last.time < 400 && Math.hypot(x - last.x, y - last.y) < 24) {
      event.preventDefault()
      event.stopPropagation()
      return
    }
    lastTap.current = event.target.closest('.offer, .envelope button') ? { x, y, time } : null
  }

  useEffect(() => {
    heading.current?.focus()
  }, [view.level, view.phase])

  return (
    <main className={view.result ? 'practice results' : 'practice arena'}>
      <small className="kicker">Chapter {chapter(view.level)}</small>
      <header>
        <h1 ref={heading} tabIndex={-1}>{levels[view.level].title}</h1>
        <button className="quiet" onClick={onHome}>Back to start</button>
      </header>
      <div className="sr-only" role="status" aria-label="Round result" aria-atomic="true">
        {view.result && `Market ${view.result.market}. ${view.result.outcome}. ${signed(view.result.net)} net points after fees.`}
      </div>
      {view.phase === 'inspect' ? (
        <>
          <div className="brief"><LevelBrief level={view.level} /></div>
          <div className="arena-grid" onClickCapture={guardReceipt}>
            <div>
              <OrderHistory history={view} dealerIntro />
              <h2>Clues for sale</h2>
              <p className="mb-4">Clues are optional. Each shows a past dealer result in A. Past wins and losses don’t count. Each fee comes off your score once, whichever market you pick.</p>
              <CluePurchase view={view} dispatch={dispatch} />
            </div>
            <div role="group" aria-label="Choose a market">
              <h2>Pick a market</h2>
              <p>In one market, some customers know the final value in advance. Can you find the other market?</p>
              <p className="my-4">Choosing A or B locks in all {levels[view.level].trades} future trades and ends clue buying.</p>
              <Dossiers onChoose={market => dispatch({ type: 'choose', market, step: view.step })} />
            </div>
          </div>
        </>
      ) : view.result && (
        <>
          <RoundResult result={view.result}>
            <CluePurchase view={view} dispatch={dispatch} />
          </RoundResult>
          <LevelAnswer level={view.level} review={view.result.review} />
        </>
      )}
      {invitation && <ShareRound link={invitation} />}
      {view.result && (
        <ShareRound result={`The Price of a Clue · ${levels[view.level].title} · ${signed(view.result.net)} net points`} />
      )}
      {view.result && (
        <nav className="mt-4 grid gap-3 sm:grid-cols-2" aria-label="Continue playing">
          <button className="secondary" onClick={() => dispatch({ type: 'replay', step: view.step })}>
            Replay this round
          </button>
          {next
            ? <button onClick={() => onPlay(next)}>Next level · {levels[next].title}</button>
            : <button onClick={onHome}>Choose another level</button>}
        </nav>
      )}
    </main>
  )
}
