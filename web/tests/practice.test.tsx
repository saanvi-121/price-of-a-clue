// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import App from '../src/App'
import { generateWorld } from '../src/engine/world'
import { commit, newPractice, replay } from '../src/game/practice'
import rounds from './data/rounds.json'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it('uses the dealer perspective for both customer directions at 90', () => {
  const { history } = generateWorld('one_clue', 0)
  expect(history).toContainEqual({ side: 'buy', price: 102, value: 90, dealer: 12 })
  expect(history).toContainEqual({ side: 'sell', price: 98, value: 90, dealer: -8 })
})

it('locks one market per attempt and reuses the original world for both sides', () => {
  for (const example of rounds.filter(row => row.level === 'one_clue')) {
    const world = generateWorld('one_clue', example.seed)
    const first = commit({ world, result: null }, 'A')
    expect(first.result?.total).toBe(example.grossA)
    expect(commit(first, 'B')).toBe(first)
    const again = replay(first)
    expect(again.world).toBe(world)
    expect(commit(again, 'B').result?.total).toBe(example.grossB)
  }
})

it('redraws a repeated seed for a new round', () => {
  vi.spyOn(crypto, 'getRandomValues')
    .mockReturnValueOnce(new Uint32Array([0]))
    .mockReturnValueOnce(new Uint32Array([4294967295]))
  expect(newPractice(0).world.seed).toBe(4294967295)
})

function click(name: string) {
  fireEvent.click(screen.getByRole('button', { name }))
}

it.each(['Skip example', 'Choose a market'])('plays ten trades via %s', action => {
  const draws = vi.spyOn(crypto, 'getRandomValues')
    .mockReturnValueOnce(new Uint32Array([26]))
    .mockReturnValueOnce(new Uint32Array([1]))
  render(<App />)
  click('Start')
  click(action)
  expect(screen.getByText('489 buys · 511 sells')).toBeTruthy()
  expect(screen.queryByRole('table')).toBeNull()
  click('Market A')
  expect(screen.getByText('Market A · 0 points')).toBeTruthy()
  expect(screen.getAllByRole('row')).toHaveLength(11)
  expect(screen.queryByRole('button', { name: 'Market B' })).toBeNull()
  const breakdown = screen.getByRole('table').textContent
  click('Play again')
  click('Market A')
  expect(screen.getByRole('table').textContent).toBe(breakdown)
  click('Play again')
  click('Market B')
  expect(screen.getByText('Market B · +60 points')).toBeTruthy()
  expect(draws).toHaveBeenCalledTimes(1)
  click('New round')
  click('Market A')
  expect(screen.getByText(/^Seed 1 ·/)).toBeTruthy()
  click('Back to start')
  expect(screen.getByRole('button', { name: 'Start' })).toBeTruthy()
})
