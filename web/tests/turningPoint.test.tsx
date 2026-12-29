// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import App from '../src/App'
import { audit } from '../src/engine/audit'

afterEach(cleanup)

function reviewSeed(seed: number) {
  render(<App />)
  for (const label of ['Test a round', 'Seed ' + seed, 'Buy clue 1 · 3 points']) {
    fireEvent.click(screen.getByText(label))
  }
  expect(screen.queryByText('Review each choice')).toBeNull()
  fireEvent.click(screen.getByText('Choose A'))
  fireEvent.click(screen.getByText('Review each choice'))
  const [purchase, pick] = screen.getAllByRole('listitem')
  expect(within(purchase).getByText(/equally likely/)).toBeTruthy()
  expect(within(purchase).getByText('Clue value before this fee · 4.20 points')).toBeTruthy()
  expect(within(purchase).getByText('Clue fee · 3 points')).toBeTruthy()
  const math = within(pick).getByText('Show the math')
  expect(math.closest('details')?.open).toBe(false)
  fireEvent.click(math)
  expect(math.closest('details')?.open).toBe(true)
  return within(pick)
}

it('explains why A stays ahead after a win even if the next clue is a loss', () => {
  const pick = reviewSeed(26)
  expect(pick.getByText(/Even a loss would leave A ahead at 54.35%/)).toBeTruthy()
  expect(pick.getByText('Best available · Choose A (+5.00)')).toBeTruthy()
  expect(pick.getByText('Clue value before this fee · 0.00 points')).toBeTruthy()
  expect(pick.getByText('Clue fee · 1 point')).toBeTruthy()
  expect(pick.getByText(/0.00 − 1 = -1.00/)).toBeTruthy()
})

it('explains the switch after a loss and prices it separately from the fee', () => {
  const pick = reviewSeed(0)
  expect(pick.getByText(/switch the pick to A \(54.35%\).*keep B ahead \(66.22%\)/)).toBeTruthy()
  expect(pick.getByText('Best available · Buy a clue (+3.67)')).toBeTruthy()
  expect(pick.getByText(/1.33 − 1 = \+0.33/)).toBeTruthy()
})

it('uses the actual level rules and stops offering branches when clues run out', () => {
  const review = audit(5, [3, 1], 'LW', 'A', 0)
  expect(review.choices[1].clue?.gross).toBeCloseTo(2 / 3, 10)
  expect(review.choices[1].bestActions).toEqual(['B'])
  expect(review.choices[2].clue).toBeNull()
  expect(review.choices[2].outlook.probability).toBeCloseTo(25 / 46, 10)
  expect(audit(10, [3], 'W', 'A', 0).choices[1].clue).toBeNull()
})
