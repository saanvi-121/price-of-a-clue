import { useEffect, useReducer, useRef, useState } from 'react'
import type { Level, Market } from './engine/world'
import { playerView } from './game/playerView'
import { commit, newPractice, replay, type PracticeRound } from './game/practice'
import { SoundProvider } from './ui/Sound'
import { Laboratory } from './ui/Laboratory'
import { SpreadRound } from './ui/SpreadRound'
import { ArchiveNav } from './ui/ArchiveNav'
import { Landing, Practice } from './ui/Screens'
import { MarketChoice, PracticeSummary } from './ui/PracticeRound'
import { createRound, mainRoundReducer, roundReducer, roundView, type Round } from './game/round'
import { challengeLink, leaveChallenge, parseChallenge } from './lib/challenge'
import { createProgress, type Progress } from './lib/progress'
import { InformationShop } from './ui/InformationShop'

function MainRound({ initial, onHome, onPlay, progress }: {
  progress: Progress
  initial: Round
  onHome: () => void
  onPlay: (level: Level) => void
}) {
  const [state, dispatch] = useReducer(mainRoundReducer, initial)
  const view = roundView(state)
  const net = view.result?.net
  useEffect(() => {
    if (net !== undefined) progress.record(state, net, false)
  }, [progress, state, net])

  return (
    <InformationShop view={view} dispatch={dispatch} onHome={onHome} onPlay={onPlay}
      invitation={challengeLink(window.location.origin, state.world)} />
  )
}

function startRound(level: Level, seed: number) {
  const ready = createRound(level, seed)
  return roundReducer(ready, { type: 'inspect', step: ready.step })
}

export default function App() {
  const [challenge] = useState(() => parseChallenge(window.location.search))
  const [mainRound, setMainRound] = useState<Round | 'invalid' | null>(() => {
    if (!challenge || challenge === 'invalid') return challenge
    if (challenge.level === 'spread') return null
    return startRound(challenge.level, challenge.seed)
  })

  const [lab, setLab] = useState(() => !window.location.search && window.location.hash === '#lab')
  useEffect(() => {
    function syncLab() {
      if (!window.location.search) setLab(window.location.hash === '#lab')
    }
    window.addEventListener('hashchange', syncLab)
    return () => window.removeEventListener('hashchange', syncLab)
  }, [])

  const game = useRef<HTMLDivElement>(null)
  const wasInLab = useRef(false)
  useEffect(() => {
    if (wasInLab.current && !lab) game.current?.querySelector<HTMLElement>('[tabindex="-1"]')?.focus()
    wasInLab.current = lab
  }, [lab])

  function showLab(open: boolean) {
    // Leave invitations intact, including when suspending a paid round.
    if (!window.location.search && (open || window.location.hash === '#lab')) {
      window.history.replaceState(null, '', open ? '/#lab' : '/')
    }
    setLab(open)
  }

  const [spreadSeed, setSpreadSeed] = useState<number | null>(
    challenge && challenge !== 'invalid' && challenge.level === 'spread' ? challenge.seed : null,
  )

  function play(level: Level | 'spread', seed?: number) {
    if (lab && level === 'spread' && spreadSeed !== null) return showLab(false)
    if (lab && mainRound && mainRound !== 'invalid' && mainRound.world.level === level) {
      showLab(false)
      return
    }
    showLab(false)
    leaveChallenge()
    setRound(null)
    setPracticing(false)
    const nextSeed = seed ?? crypto.getRandomValues(new Uint32Array(1))[0]
    setSpreadSeed(level === 'spread' ? nextSeed : null)
    setMainRound(level === 'spread' ? null : startRound(level, nextSeed))
  }

  const [practicing, setPracticing] = useState(false)
  const [round, setRound] = useState<PracticeRound | null>(null)

  const [progress] = useState(createProgress)
  useEffect(() => {
    if (round?.result) progress.record(round, round.result.total, true)
  }, [progress, round])

  function home() {
    showLab(false)
    leaveChallenge()
    setSpreadSeed(null)
    setMainRound(null)
    setRound(null)
    setPracticing(false)
  }

  function choose(market: Market) {
    setRound(current => current === round && current ? commit(current, market) : current)
  }

  function practice() {
    if (lab && practicing) return showLab(false)
    home()
    setPracticing(true)
  }

  const current = mainRound === 'invalid' ? 'invalid' : mainRound?.world.level ?? (spreadSeed !== null ? 'spread' : practicing ? 'practice' : 'home')
  let screen
  if (mainRound === 'invalid') {
    screen = (
      <main className="practice">
        <h1>We couldn’t open this challenge</h1>
        <p className="intro">Check that you copied the whole link, or start a new round.</p>
        <button onClick={home}>Back to start</button>
      </main>
    )
  } else if (mainRound) {
    screen = <MainRound progress={progress} key={mainRound.world.level} initial={mainRound} onPlay={play} onHome={home} />
  } else if (spreadSeed !== null) {
    screen = <SpreadRound key={spreadSeed} seed={spreadSeed} onHome={home} onNew={() => play('spread')} />
  } else if (!practicing) {
    screen = <Landing onLab={() => showLab(true)} progress={progress} onStart={practice} onPlay={play} />
  } else {
    screen = (
      <main className="practice">
        <header>
          <h1>Practice</h1>
          <button className="quiet" onClick={home}>Back to start</button>
        </header>
        {!round ? (
          <Practice onContinue={() => setRound(newPractice())} />
        ) : round.result ? (
          <PracticeSummary
            result={round.result}
            onReplay={() => setRound(replay(round))}
            onNew={() => setRound(newPractice(round.world.seed))}
          />
        ) : (
          <MarketChoice history={playerView(round.world)} onChoose={choose} />
        )}
      </main>
    )
  }

  return (
    <SoundProvider>
      <ArchiveNav current={lab ? 'lab' : current} onLab={() => showLab(true)} progress={progress} onHome={home} onPlay={play} onStart={practice} />
      <div ref={game} hidden={lab}>{lab && current === 'home' ? null : screen}</div>
      {lab && <Laboratory onReturn={() => showLab(false)} resume={!!mainRound || spreadSeed !== null || practicing} />}
    </SoundProvider>
  )
}
