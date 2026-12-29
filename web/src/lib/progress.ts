import { levels } from '../engine/levels'
import { ruleVersion, type World } from '../engine/world'

export const progressKey = 'price-of-a-clue.progress'
const schema = 1

type Attempt = { world: World }
type Entry = Pick<World, 'version' | 'level' | 'seed'> & {
  net: number
  practice: boolean
  replay: boolean
}

function validEntry(row: Entry) {
  return row && typeof row === 'object' && Object.keys(row).length === 6 &&
    row.version === ruleVersion && typeof row.level === 'string' && Object.hasOwn(levels, row.level) &&
    Number.isInteger(row.seed) && row.seed >= 0 && row.seed <= 0xffffffff &&
    Number.isSafeInteger(row.net) && typeof row.replay === 'boolean' &&
    typeof row.practice === 'boolean' && (!row.practice || row.level === 'one_clue')
}

// Derive first attempts from completion order so a replay cannot replace the first score.
function history(entries: Entry[]) {
  const seen = new Set<string>()
  const completed = new Set<Entry['level']>()
  let firstAttempts = 0
  let firstNet = 0
  const rows = entries.map(row => {
    const key = [row.version, row.level, row.seed].join('/')
    if (row.practice) return { ...row, kind: row.replay ? 'Practice replay' : 'New practice' }
    if (row.replay) return { ...row, kind: 'Replay' }
    if (seen.has(key)) return { ...row, kind: 'Repeat' }
    seen.add(key)
    completed.add(row.level)
    firstAttempts++
    firstNet += row.net
    return { ...row, kind: 'First attempt' }
  })
  return { rows, completed: [...completed], firstAttempts, firstNet }
}

export function createProgress() {
  let entries: Entry[] = []
  let warning = ''
  const recorded = new WeakSet<Attempt>()
  const played = new WeakSet<World>()

  function refresh() {
    // Keep this session's results in memory if storage fails. Leave unreadable data untouched.
    if (warning) return
    try {
      const raw = window.localStorage.getItem(progressKey)
      if (raw === null) {
        entries = []
        return
      }
      const saved = JSON.parse(raw)
      if (saved?.schema !== schema || !Array.isArray(saved.entries) || !saved.entries.every(validEntry)) {
        warning = 'Saved progress is unreadable or from another version. New scores are temporary until you clear progress.'
        return
      }
      entries = saved.entries
    } catch {
      warning = 'Could not read saved progress. New scores are temporary in this tab.'
    }
  }

  function record(attempt: Attempt, net: number, practice: boolean) {
    // A resolution keeps its object across renders. Replay creates a new attempt on the same world.
    if (recorded.has(attempt)) return
    recorded.add(attempt)
    const { world } = attempt
    const { version, level, seed } = world
    refresh()
    entries.push({ version, level, seed, net, practice, replay: played.has(world) })
    played.add(world)
    if (warning) return
    try {
      window.localStorage.setItem(progressKey, JSON.stringify({ schema, entries }))
    } catch {
      warning = 'Could not save progress. New scores are temporary in this tab.'
    }
  }

  function read() {
    refresh()
    return { ...history(entries), warning }
  }

  function clear() {
    entries = []
    try {
      window.localStorage.removeItem(progressKey)
      warning = ''
    } catch {
      warning = 'Cleared this tab only. Your browser blocked removal of saved progress.'
    }
    return read()
  }

  return { record, read, clear }
}

export type Progress = ReturnType<typeof createProgress>
