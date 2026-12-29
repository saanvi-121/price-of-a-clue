// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import App from '../src/App'
import { levels, levelOrder } from '../src/engine/levels'
import { decision } from '../src/engine/decision'
import reference from './data/decisions.json'

afterEach(cleanup)

function click(name: string) {
  fireEvent.click(screen.getByRole('button', { name }))
}

const scenarios = [
  ['one_clue', 'First Look', '+1.00'],
  ['short_round', 'The Short Round', '0.00'],
  ['second_clue', 'One More Clue', '+1.20'],
  ['unlock', 'The Unlock', '+0.16'],
] as const

it.each(scenarios)('plays %s with the reference prices, trade count and start value', (level, title, start) => {
  const { trades, fees, nodes } = reference[level]
  const rules = levels[level]
  expect(rules).toMatchObject({ title, trades, fees })
  const best = Math.max(...Object.values(nodes.start.future_ev))
  expect(best).toBeCloseTo(Number(start), 10)
  expect(Math.max(...Object.values(decision(rules.trades, rules.fees).values))).toBeCloseTo(best, 10)

  render(<App />)
  expect(screen.getByText(rules.question)).toBeTruthy()
  click((levelOrder.indexOf(level) + 1) + ' · ' + title)
  expect(screen.getByText(rules.question)).toBeTruthy()
  expect(screen.getByText(trades + ' trades')).toBeTruthy()
  const history = screen.getByText(/First five orders/).textContent
  for (const [index, fee] of fees.entries()) {
    expect(screen.getAllByRole('button', { name: /Buy clue/ })).toHaveLength(1)
    click('Buy clue ' + (index + 1) + ' · ' + fee + (fee === 1 ? ' point' : ' points'))
  }
  expect(screen.queryByRole('button', { name: /Buy clue/ })).toBeNull()
  expect(screen.getByRole('main').textContent).not.toMatch(/best starting|best available|optimal|was worth|inside the markets/i)
  click('Choose B')
  expect(screen.getByText('Market B locked in for ' + trades + ' trades')).toBeTruthy()
  expect(screen.getByText('Fees paid · ' + fees.reduce((a, b) => a + b, 0) + ' points')).toBeTruthy()
  expect(screen.getByText('Best starting value').nextElementSibling?.textContent).toBe(start)
  expect(screen.getByText(/The first clue was worth/)).toBeTruthy()
  const net = screen.getByText(/Net score/).textContent
  click('Replay this round')
  expect(screen.getByText(/First five orders/).textContent).toBe(history)
  expect(screen.getByText('Fees paid · 0 points')).toBeTruthy()
  expect(screen.queryByText(/The first clue was worth/)).toBeNull()
  for (const fee of fees) fireEvent.click(screen.getByRole('button', { name: new RegExp('Buy clue .* · ' + fee) }))
  click('Choose B')
  expect(screen.getByText(/Net score/).textContent).toBe(net)
})

it('moves through all levels in order with free choices and returns to selection', () => {
  expect(levelOrder).toEqual(scenarios.map(([key]) => key))
  render(<App />)
  click('Play with clues')
  for (const [index, [, title]] of scenarios.entries()) {
    if (index) click('Next level · ' + title)
    expect(screen.getByRole('heading', { name: title })).toBeTruthy()
    expect(screen.getByText('Fees paid · 0 points')).toBeTruthy()
    click('Choose A')
  }
  expect(screen.queryByText(/Next level/)).toBeNull()
  click('Choose another level')
  expect(screen.getByText('Choose a level')).toBeTruthy()
})
