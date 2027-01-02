import { levelOrder } from '../engine/levels'
import { ruleVersion, type World } from '../engine/world'

type Challenge = Pick<World, 'version' | 'level' | 'seed'>
  | { version: 2; level: 'spread'; seed: number }

export function challengeLink(origin: string, { version, level, seed }: Challenge) {
  const link = new URL('/', origin)
  link.search = new URLSearchParams({ v: String(version), level, seed: String(seed) }).toString()
  return link.href
}

export function parseChallenge(search: string): Challenge | 'invalid' | null {
  if (!search) return null
  const params = new URLSearchParams(search)
  const level = levelOrder.find(key => key === params.get('level'))
  const seed = params.get('seed')
  // Three required names and exactly three entries exclude extras and duplicates.
  if (params.size !== 3 ||
      !seed || !/^(0|[1-9][0-9]{0,9})$/.test(seed) || Number(seed) > 0xffffffff) {
    return 'invalid'
  }
  if (params.get('v') === '2' && params.get('level') === 'spread') {
    return { version: 2, level: 'spread', seed: Number(seed) }
  }
  if (params.get('v') !== String(ruleVersion) || !level) return 'invalid'
  return { version: ruleVersion, level, seed: Number(seed) }
}

export function leaveChallenge() {
  if (window.location.search) window.history.replaceState(null, '', '/')
}
