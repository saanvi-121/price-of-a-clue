import { chapter } from './chapter'
import { focusOnMount } from './focus'
import type { Progress } from '../lib/progress'
import { ProgressPanel } from './ProgressPanel'
import { levelOrder, levels, type Level } from '../engine/levels'
import { LevelBrief } from './LevelBrief'

type LandingProps = {
  progress: Progress
  onStart: () => void
  onPlay: (level: Level, seed?: number) => void
}

export function Landing({ onStart, onPlay, progress }: LandingProps) {
  return (
    <main>
      <section className="hero">
        <div>
          <small className="kicker">A game of imperfect information</small>
          <h1 ref={focusOnMount} tabIndex={-1}>The Price<br /><em>of a Clue</em></h1>
          <p className="intro">Two markets. One decision.<br />How much would you pay for a clue?</p>
          <div className="hero-actions">
            <button onClick={() => onPlay(levelOrder[0])}>Play with clues</button>
            <button className="quiet practice-start" aria-label="Start" aria-describedby="practice-label" onClick={onStart}>
              <span>Start</span> <span id="practice-label">practice</span>
            </button>
          </div>
        </div>
        <img src="/art/cards.webp" width="1280" height="1024" alt="Two evidence cards marked A and B beneath a brass lens." />
      </section>
      <section className="chapters">
        <h2>Choose a level</h2>
        <p className="sr-only">Start with First Look or try any level. Take your time.</p>
        <ol>
          {levelOrder.map((level, index) => (
            <li key={level}>
              <button aria-label={`${index + 1} · ${levels[level].title}`} onClick={() => onPlay(level)}>
                <small>Chapter {chapter(level)}</small>
                <span>{levels[level].title}</span>
              </button>
              <LevelBrief level={level} />
            </li>
          ))}
        </ol>
      </section>
      <ProgressPanel progress={progress} />
      <section className="rules">
        <h2>How to play</h2>
        <dl className="grid gap-6 sm:grid-cols-3">
          <div><dt>Read the history</dt><dd>Look at past buys and sells in Market A for free.</dd></div>
          <div><dt>Price the evidence</dt><dd>Spend points to see how a past trade ended, or keep your points.</dd></div>
          <div><dt>Pick a market</dt><dd>Choose A or B for all future trades. Your score is what you earn after clue fees.</dd></div>
        </dl>
      </section>
      {import.meta.env.DEV && (
        <details>
          <summary>Test a round</summary>
          <div className="mt-3 flex gap-3">
            {[0, 26].map(seed => (
              <button key={seed} onClick={() => onPlay('second_clue', seed)}>Seed {seed}</button>
            ))}
          </div>
        </details>
      )}
    </main>
  )
}

export function Practice({ onContinue }: { onContinue: () => void }) {
  return (
    <section className="tutorial">
      <small className="kicker">Prologue · The Dealer</small>
      <h2 ref={focusOnMount} tabIndex={-1}>You’re the dealer</h2>
      <button className="quiet" onClick={onContinue}>Skip example</button>
      <p className="intro">A customer buys from you for 102 points. The contract settles at 90, so you keep the difference.</p>
      <p className="example">102 − 90 = <strong>12-point win</strong></p>
      <p className="intro">When a customer sells to you for 98, you pay 98. If it settles at 90, you lose 8 points.</p>
      <button onClick={onContinue}>Choose a market</button>
    </section>
  )
}
