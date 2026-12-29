import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'

type Cue = 'wax' | 'turn' | 'paper' | 'chime'
type Track = Cue | 'piano'
const defaults = { music: false, effects: false, musicLevel: 28, effectsLevel: 55, muted: false }
type Preferences = typeof defaults
const key = 'price-of-a-clue.audio.v1'

function read(): Preferences {
  try {
    const p = JSON.parse(localStorage.getItem(key) || 'null')
    if (p && [p.music, p.effects, p.muted].every(v => typeof v === 'boolean') &&
      [p.musicLevel, p.effectsLevel].every(v => Number.isInteger(v) && v >= 0 && v <= 100)) {
      return { music: p.music, effects: p.effects, muted: p.muted, musicLevel: p.musicLevel, effectsLevel: p.effectsLevel }
    }
  } catch { /* Storage is optional. */ }
  return defaults
}

const AudioSettings = createContext<{
  prefs: Preferences
  update: (change: Partial<Preferences>) => void
  play: (cue: Cue) => void
  failed: boolean
}>({
  prefs: defaults,
  update: () => {},
  play: () => {},
  failed: false,
})

export function useCue() {
  return useContext(AudioSettings).play
}

export function SoundProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState(read)
  const current = useRef(prefs)
  const [failed, setFailed] = useState(false)
  const blocked = useRef(false)
  const tracks = useRef(new Map<Track, HTMLAudioElement>())

  const play = useCallback((name: Track) => {
    const p = current.current
    const music = name === 'piano'
    if ((music && blocked.current) || document.hidden || p.muted || !(music ? p.music : p.effects)) return
    try {
      const player = tracks.current.get(name) ?? new Audio('/audio/' + name + (music ? '.m4a' : '.wav'))
      tracks.current.set(name, player)
      player.loop = music
      player.volume = (music ? p.musicLevel : p.effectsLevel) / 100
      if (music && !player.paused) return
      if (!music) player.currentTime = 0
      player.play().catch(error => {
        if (error?.name === 'AbortError') return
        if (music) blocked.current = true
        setFailed(true)
      })
    } catch { setFailed(true) }
  }, [])

  function update(change: Partial<Preferences>) {
    const next = { ...current.current, ...change }
    current.current = next
    setPrefs(next)
    blocked.current = false
    setFailed(false)
    try { localStorage.setItem(key, JSON.stringify(next)) } catch { /* Session only. */ }
    tracks.current.forEach((track, name) => {
      if (next.muted || !(name === 'piano' ? next.music : next.effects)) track.pause()
    })
    play('piano')
    if (change.effects || change.effectsLevel !== undefined) play('turn')
  }

  useEffect(() => {
    const players = tracks.current
    const pause = () => players.forEach(player => player.pause())
    const hide = () => { if (document.hidden) pause() }
    // Restored preferences still require a gesture in the new document.
    const resume = (event: Event) => { if (event.isTrusted) play('piano') }
    document.addEventListener('click', resume)
    document.addEventListener('keydown', resume)
    document.addEventListener('visibilitychange', hide)
    return () => {
      document.removeEventListener('click', resume)
      document.removeEventListener('keydown', resume)
      document.removeEventListener('visibilitychange', hide)
      pause()
    }
  }, [play])

  return <AudioSettings.Provider value={{ prefs, update, play, failed }}>{children}</AudioSettings.Provider>
}

export function SoundControls() {
  const { prefs, update, failed } = useContext(AudioSettings)
  return (
    <section className="sound-controls">
      <h2>Sound</h2>
      <button className="secondary w-full" onClick={() => update({ muted: !prefs.muted })}>
        {prefs.muted ? 'Unmute audio' : 'Mute all'}
      </button>
      {(['music', 'effects'] as const).map(channel => {
        const label = channel === 'music' ? 'Piano music' : 'Sound effects'
        const level = channel === 'music' ? 'musicLevel' : 'effectsLevel'
        return (
          <div key={channel}>
            <label><input type="checkbox" checked={prefs[channel]}
              onChange={e => update({ [channel]: e.target.checked })} />{label}</label>
            <label>Volume
              <input aria-label={label + ' volume'} type="range" min="0" max="100"
                value={prefs[level]} onChange={e => update({ [level]: Number(e.target.value) })} />
              <strong>{prefs[level]}%</strong>
            </label>
          </div>
        )
      })}
      <p>Preferences stay in this browser when storage is available.</p>
      {failed && <p role="status">Some audio could not play. You can keep playing in silence.</p>}
    </section>
  )
}
