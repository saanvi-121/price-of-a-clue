import { chapter } from './chapter'
import { focusOnMount } from './focus'
import type { Progress } from '../lib/progress'
import { ProgressPanel } from './ProgressPanel'
import { levelOrder, levels, type Level } from '../engine/levels'
import { LevelBrief } from './LevelBrief'

type LandingProps = {
  onLab: () => void
  progress: Progress
  onStart: () => void
  onPlay: (level: Level | 'spread', seed?: number) => void
}

export function Landing({ onLab, onStart, onPlay, progress }: LandingProps) {
  return (
    <main>
      <section className="hero">
        <div>
          <small className="kicker">An interactive math game</small>
          <h1 ref={focusOnMount} tabIndex={-1}>The Price<br /><em>of a Clue</em></h1>
          <p className="tagline">How much would you pay to know more?</p>
          <p className="intro">In one market, some customers know more than you do. Spend points on clues or pick A or B now for the whole round.</p>
          <div className="hero-actions">
            <button onClick={() => onPlay(levelOrder[0])}>Play with clues</button>
            <button className="quiet practice-start" aria-label="Start" aria-describedby="practice-label" onClick={onStart}>
              <span>Start</span> <span id="practice-label">practice</span>
            </button>
          </div>
          <button className="quiet learn" onClick={() => {
            const heading = document.getElementById('experiment')
            heading?.focus({ preventScroll: true })
            heading?.scrollIntoView?.({ block: 'start' })
          }}>Learn about the experiment</button>
          <p className="scope-note">No finance experience required. All points are fictional.</p>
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
          <li>
            <button aria-label="5 · Set the Spread" onClick={() => onPlay('spread')}>
              <small>Chapter V</small>
              <span>Set the Spread</span>
            </button>
            <p>30 opportunities · 1 clue</p>
            <p>Would you trade less often for a better price?</p>
          </li>
        </ol>
      </section>
      <Experiment />
      <section className="rules lab-entry">
        <div>
          <small className="kicker">Independent study · Unscored</small>
          <h2>Research Laboratory</h2>
          <p>Change the trade count and clue prices. Can you predict which strategy earns the most on average?</p>
        </div>
        <button className="secondary" onClick={onLab}>Open laboratory</button>
      </section>
      <ProgressPanel progress={progress} />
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

function Experiment() {
  return (
    <section className="rules experiment" aria-labelledby="experiment">
      <div className="experiment-intro">
        <div>
          <small className="kicker">The experiment</small>
          <h2 id="experiment" tabIndex={-1}>Is the next clue worth its price?</h2>
        </div>
        <p>You’re the dealer. When a customer buys, you sell. In one market, some customers know
          the final value in advance. That makes it less profitable for you on average. You don’t
          know which market it is. Would a clue change your pick enough to justify its cost?</p>
      </div>
      <h2>How to play</h2>
      <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div><dt>01 · Investigate</dt><dd>Inspect 1,000 past orders in Market A for free. You see which way customers traded. How did those trades end?</dd></div>
        <div><dt>02 · Information Marketplace</dt><dd>Buy a clue to uncover a past result, or keep your points. Each fee comes off your score once.</dd></div>
        <div><dt>03 · Choose a market</dt><dd>Commit to A or B for the entire round. Only future trades count toward trading profit.</dd></div>
        <div><dt>04 · Review the result</dt><dd>See your profit after fees. Then check whether each choice made mathematical sense given what you knew.</dd></div>
      </dl>
      <div className="experiment-notes">
        <div>
          <h2>Would you choose differently?</h2>
          <p>A good decision can lose points. A poor one can win. Try the same puzzle with a friend and compare where you stopped buying clues.</p>
          <dl className="grid gap-4 mt-4">
            <div><dt>Mathematical Decision Quality Analysis</dt><dd>Compare your choices with the best options available at each step. See how many points you gave up on average, even if you won this round.</dd></div>
            <div><dt>Parallel Market Replay</dt><dd>What if you’d picked the other market? Replay both sets of trades with the same fees, then compare strategies that pay for their own clues.</dd></div>
            <div><dt>Reproducible challenges</dt><dd>Send a challenge link to give a friend the same orders, clues and future trades. Your decisions and score stay private.</dd></div>
          </dl>
        </div>
        <div>
          <h2>Why play?</h2>
          <p>How do you make a decision under uncertainty? Curious beginners and casual puzzle players can play by instinct. Students, mathematics enthusiasts and anyone curious about quantitative finance can explore the math behind each choice.</p>
          <details>
            <summary>The math behind the puzzle</summary>
            <dl className="grid gap-4">
              <div><dt>Bayesian reasoning</dt><dd>How should a new clue change your belief about which market has informed customers?</dd></div>
              <div><dt>Expected value</dt><dd>What would each choice earn on average over many rounds with the same evidence?</dd></div>
              <div><dt>Value of information</dt><dd>How much could you gain by seeing one more result before deciding? Compare that gain with the fee.</dd></div>
              <div><dt>Adverse selection</dt><dd>Customers who know more than you can choose when to trade at your expense.</dd></div>
              <div><dt>Counterfactual reasoning</dt><dd>Change your pick while keeping the world fixed. What would have happened?</dd></div>
            </dl>
          </details>
          <details>
            <summary>How the experiment works</summary>
            <p>A fair coin assigns the two market types. In one, customers buy or sell at random. In the other, each customer has a 40% chance of knowing the final value and trading on it. The rest trade at random.</p>
            <p>Each contract independently ends at 90 or 110 with equal probability. You buy at 98 and sell at 102. Both markets’ trades are fixed before you act. Buying evidence changes what you know.</p>
            {/* Add methodology and repository links here once their public destinations are verified. */}
          </details>
          <p className="scope-note">This controlled simulation uses fictional markets. It does not model live trading or offer investment advice.</p>
        </div>
      </div>
    </section>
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
