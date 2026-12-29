// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import App from '../src/App'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it('explains the stakes and audience without starting a round', () => {
  const draw = vi.spyOn(crypto, 'getRandomValues')
  render(<App />)
  expect(screen.getByText('How much would you pay to know more?')).toBeTruthy()
  expect(screen.getByText(/No finance experience required. All points are fictional/)).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Learn about the experiment' }))
  expect(document.activeElement).toBe(screen.getByRole('heading', { name: /Is the next clue/ }))
  expect(draw).not.toHaveBeenCalled()
  expect(localStorage.getItem('price-of-a-clue.progress')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Play with clues' }))
  expect(screen.getByRole('heading', { name: 'First Look' })).toBeTruthy()
})

it('keeps the math and assumptions optional and leaves out answers and placeholder links', () => {
  render(<App />)
  const notes = within(screen.getByRole('region', { name: /Is the next clue/ }))
  for (const label of ['The math behind the puzzle', 'How the experiment works']) {
    const summary = notes.getByText(label)
    expect(summary.closest('details')?.open).toBe(false)
    fireEvent.click(summary)
    expect(summary.closest('details')?.open).toBe(true)
  }
  expect(notes.getByText('Bayesian reasoning')).toBeTruthy()
  expect(notes.getByText(/40% chance/)).toBeTruthy()
  expect(notes.getByText('Parallel Market Replay')).toBeTruthy()
  expect(notes.queryByText(/best starting value|optimal strategy|research laboratory/i)).toBeNull()
  expect(notes.queryByRole('link')).toBeNull()
})
