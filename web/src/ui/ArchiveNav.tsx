import { SoundControls, useCue } from './Sound'
import { chapter } from './chapter'
import { useLayoutEffect, useRef, useState } from 'react'
import { levelOrder, levels, type Level } from '../engine/levels'
import type { Progress } from '../lib/progress'
import { ProgressPanel } from './ProgressPanel'

type Props = {
  onLab: () => void
  current: Level | 'spread' | 'lab' | 'practice' | 'home' | 'invalid'
  progress: Progress
  onHome: () => void
  onStart: () => void
  onPlay: (level: Level | 'spread') => void
}

export function ArchiveNav({ current, progress, onLab, onHome, onStart, onPlay }: Props) {
  const cue = useCue()
  const dialog = useRef<HTMLDialogElement>(null)
  const [panel, setPanel] = useState<'chapters' | 'records' | 'sound' | null>(null)

  useLayoutEffect(() => {
    const drawer = dialog.current
    if (!panel || !drawer) return
    if (!drawer.open) drawer.showModal()
    drawer.querySelector('button')?.focus()
  }, [panel])

  function open(section: 'chapters' | 'records' | 'sound') {
    if (section === 'records' && current === 'home') {
      dialog.current?.close()
      document.getElementById('progress-title')?.focus()
      return
    }
    if (section === 'chapters') cue('turn')
    setPanel(section)
  }

  function go(destination: Props['current']) {
    dialog.current?.close()
    if (destination === current) return
    if (destination === 'home') onHome()
    else if (destination === 'practice') onStart()
    else if (destination === 'lab') onLab()
    else if (destination !== 'invalid') onPlay(destination)
  }

  return (
    <header className="masthead">
      <button className="plain" aria-label="Chapters" aria-expanded={panel === 'chapters'}
        aria-controls="contents" aria-haspopup="dialog" onClick={() => open('chapters')}>
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 5H22M2 12H17M2 19H22" /></svg>
        <span>Chapters</span>
      </button>
      <button className="plain brand" onClick={onHome} aria-label="The Price of a Clue, home">
        <img src="/art/seal.svg" alt="" />The Price of a Clue
      </button>
      <button className="plain" aria-label="Progress"
        aria-haspopup={current === 'home' ? undefined : 'dialog'}
        aria-controls={current === 'home' ? 'progress-title' : 'contents'}
        onClick={() => open('records')}>
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 3H20V21H5Q3 21 3 19V5Q3 3 5 3ZM7 3V21M11 8H17M11 12H17" /></svg>
        <span>Progress</span>
      </button>
      <button className="plain sound-button" aria-label="Sound" aria-haspopup="dialog" aria-controls="contents"
        aria-expanded={panel === 'sound'} onClick={() => open('sound')}>
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9H7L13 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19" /></svg>
        <span>Sound</span>
      </button>
      <dialog id="contents" ref={dialog} aria-label={panel === 'records' ? 'Progress records' : panel === 'sound' ? 'Sound' : 'Chapters'}
        onClose={event => { if (!event.currentTarget.open) setPanel(null) }}>
        <div className="flex items-center justify-between">
          <img src="/art/seal.svg" alt="" />
          <button className="plain close" aria-label="Close drawer" onClick={() => dialog.current?.close()}>×</button>
        </div>
        {panel === 'sound' && <SoundControls />}
        {panel === 'records' && <ProgressPanel progress={progress} />}
        {panel === 'chapters' && (
          <nav aria-label="Chapters">
            <h2>Contents</h2>
            <button onClick={() => go('home')}>Title page</button>
            <button aria-current={current === 'practice' ? 'page' : undefined} onClick={() => go('practice')}>Prologue: The Dealer</button>
            {levelOrder.map((level) => (
              <button key={level} aria-current={current === level ? 'page' : undefined} onClick={() => go(level)}>
                {chapter(level)}. {levels[level].title}
              </button>
            ))}
            <button aria-current={current === 'spread' ? 'page' : undefined} onClick={() => go('spread')}>
              V. Set the Spread
            </button>
            <button onClick={() => open('records')}>Progress records</button>
            <button aria-current={current === 'lab' ? 'page' : undefined} onClick={() => go('lab')}>Research Laboratory</button>
          </nav>
        )}
      </dialog>
    </header>
  )
}
