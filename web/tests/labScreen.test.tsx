// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import App from '../src/App'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  window.history.replaceState(null, '', '/')
  localStorage.clear()
})

function open(url = '/#lab') {
  window.history.replaceState(null, '', url)
  const { container } = render(<App />)
  const drawer = container.querySelector('dialog')!
  drawer.showModal = () => { drawer.open = true }
  drawer.close = () => { drawer.open = false; drawer.dispatchEvent(new Event('close')) }
}

function click(name: string) {
  fireEvent.click(screen.getByRole('button', { name }))
}

function readResults() {
  click('Reveal results')
  const table = screen.getByRole('table', { name: 'Expected net points by strategy' })
  return within(table).getAllByRole('cell').map(cell => cell.textContent)
}

it('opens from the landing page without a seed and reveals only on request', () => {
  const draw = vi.spyOn(crypto, 'getRandomValues')
  open('/')
  click('Open laboratory')
  expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Research Laboratory' }))
  expect(screen.queryByRole('table')).toBeNull()
  expect(screen.queryByText('Show the math')).toBeNull()
  expect(readResults()).toEqual(['0.00', '+1.00', '+0.80', '+1.20'])
  expect(document.activeElement).toBe(screen.getByText('Expected net return'))
  fireEvent.click(screen.getByText('Show the math'))
  expect(screen.getByText('Show the math').closest('details')?.open).toBe(true)
  expect(draw).not.toHaveBeenCalled()
  expect(localStorage.length).toBe(0)
  click('Back to start')
  expect(window.location.hash).toBe('')
})

it('follows the lab fragment on an already open landing page', () => {
  open('/')
  window.history.replaceState(null, '', '/#lab')
  fireEvent(window, new HashChangeEvent('hashchange'))
  expect(screen.getByRole('slider', { name: 'Future trades' })).toBeTruthy()
  window.history.replaceState(null, '', '/')
  fireEvent(window, new HashChangeEvent('hashchange'))
  expect(screen.getByRole('button', { name: 'Open laboratory' })).toBeTruthy()
})

it('grades a fixed strategy fairly, clears stale predictions and restores defaults', () => {
  open()
  fireEvent.change(screen.getByRole('combobox'), { target: { value: 'The Unlock' } })
  fireEvent.click(screen.getByLabelText('Always buy one'))
  expect(readResults()).toEqual(['0.00', '−0.20', '−0.24', '+0.16'])
  expect(screen.getByText(/0.36 points less/)).toBeTruthy()
  click('Reset')
  expect(screen.queryByRole('table')).toBeNull()
  expect(screen.getByRole('radio', { name: 'Always buy one', checked: false })).toBeTruthy()
  expect(screen.getAllByRole<HTMLInputElement>('slider').map(s => s.value)).toEqual(['10', '3', '1'])
})

it('supports labelled integer sliders, tied predictions and a fresh comparison after edits', () => {
  open()
  const inputs = ['Future trades', 'First clue price', 'Second clue price'].map(name =>
    screen.getByRole<HTMLInputElement>('slider', { name }))
  expect(inputs.map(s => [s.min, s.max, s.step])).toEqual([['1','25','1'], ['0','10','1'], ['0','4','1']])
  inputs.forEach((s, i) => fireEvent.change(s, { target: { value: [15,6,2][i] } }))
  fireEvent.click(screen.getByLabelText('No clues'))
  readResults()
  expect(screen.getByText(/Correct · No clues shares/)).toBeTruthy()
  expect(screen.getAllByText('Best · tie')).toHaveLength(3)
  expect(screen.getByText('Pick B or buy clue 2 (tie)')).toBeTruthy()
  fireEvent.change(inputs[0], { target: { value: 25 } })
  expect(screen.queryByRole('table')).toBeNull()
})

it('suspends a paid challenge and preserves the seed, history and grade', () => {
  const url = '?v=1&level=second_clue&seed=26'
  open('/' + url)
  click('Buy clue 1 · 3 points')
  function visit() {
    click('Chapters')
    click('Research Laboratory')
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'The Unlock' } })
    readResults()
    click('Return to round')
    expect(window.location.search).toBe(url)
  }
  visit()
  expect(screen.getByText('Fees paid · 3 points')).toBeTruthy()
  click('Choose A')
  const record = localStorage.getItem('price-of-a-clue.progress')
  expect(record).toBeTruthy()
  visit()
  expect(localStorage.getItem('price-of-a-clue.progress')).toBe(record)
  expect(screen.getByRole('heading', { name: 'Points forgone · 0.00' })).toBeTruthy()
  expect(screen.getByText('Net score · 0 − 3 = -3 points')).toBeTruthy()
  click('Compare both markets and strategies')
  expect(screen.getByText('+57 net points')).toBeTruthy()
  expect(screen.getByText(/Both scores use the 3 points/)).toBeTruthy()
})
