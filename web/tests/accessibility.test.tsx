// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import App from '../src/App'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  window.history.replaceState(null, '', '/')
  localStorage.removeItem('price-of-a-clue.progress')
})

function click(...labels: string[]) {
  for (const label of labels) fireEvent.click(screen.getByText(label))
}

function challenge() {
  window.history.replaceState(null, '', '/?v=1&level=second_clue&seed=26')
  render(<App />)
}

it('moves focus through practice, including the outcome and replay', () => {
  render(<App />)
  const start = screen.getByRole('button', { name: 'Start', description: 'practice' })
  fireEvent.click(start)
  expect(document.activeElement).toBe(screen.getByText('You’re the dealer'))
  click('Skip example')
  expect(document.activeElement).toBe(screen.getByText('Choose one market'))
  click('Market A')
  expect(document.activeElement).toBe(screen.getByRole('heading', { name: /^(Win|Tie|Loss) · Market A/ }))
  click('Play again')
  expect(document.activeElement).toBe(screen.getByText('Choose one market'))
  click('Back to start')
  expect(document.activeElement).toBe(screen.getByRole('heading', { level: 1 }))
})

it('focuses each new clue and keeps market choices next in keyboard order', () => {
  challenge()
  click('All 1,000 orders')
  expect(screen.getByRole('region', { name: 'Market A order directions' }).tabIndex).toBe(0)
  click('Buy clue 1 · 3 points')
  expect(document.activeElement).toBe(screen.getByRole('article', { name: 'Clue 1, Market A trade 1' }))
  click('Buy clue 2 · 1 point')
  const second = screen.getByRole('article', { name: 'Clue 2, Market A trade 2' })
  expect(document.activeElement).toBe(second)
  const pick = screen.getByRole('button', { name: 'Choose A' })
  expect(second.compareDocumentPosition(pick) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
})

it('updates a pre-existing status with the result and clears it on replay', () => {
  challenge()
  const status = screen.getByRole('status', { name: 'Round result' })
  expect(status.textContent).toBe('')
  click('Buy clue 1 · 3 points', 'Choose A')
  expect(status.isConnected).toBe(true)
  expect(status.textContent).toBe('Market A. Loss. -3 net points after fees.')
  expect(status.getAttribute('aria-atomic')).toBe('true')
  click('Review each choice')
  expect(screen.getAllByText('Show the math').map(el => el.getAttribute('aria-label')))
    .toEqual(['Show the math for choice 1', 'Show the math for choice 2'])
  click('Replay this round')
  expect(status.textContent).toBe('')
  expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'One More Clue' }))
})

it('focuses the safe action on reset and returns to the progress heading', () => {
  challenge()
  click('Choose B', 'Back to start', 'Clear progress')
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Cancel', description: /Delete all/ }))
  click('Cancel')
  expect(document.activeElement).toBe(screen.getByText('Your progress'))
  click('Clear progress', 'Delete history')
  expect(document.activeElement).toBe(screen.getByText('Your progress'))
})

it('offers a selectable result if the native share target rejects the payload', async () => {
  const share = vi.fn()
  vi.stubGlobal('navigator', { share, canShare: () => false })
  challenge()
  click('Choose A', 'Share my result', 'Share result')
  expect(share).not.toHaveBeenCalled()
  expect(await screen.findByText(/Sharing is unavailable/)).toBeTruthy()
  click('Copy result')
  expect(await screen.findByText(/copy it manually/)).toBeTruthy()
  const field = screen.getByRole<HTMLInputElement>('textbox', { name: 'Result text' })
  expect(field.selectionEnd).toBe(field.value.length)
  expect(field.selectionStart).toBe(0)
})

it('leaves copying available without sharing automatically after cancellation', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  const share = vi.fn().mockRejectedValue(new DOMException('Cancelled', 'AbortError'))
  vi.stubGlobal('navigator', { share, clipboard: { writeText } })
  challenge()
  click('Challenge a friend', 'Share challenge')
  await Promise.resolve()
  expect(screen.queryByText(/Sharing is unavailable/)).toBeNull()
  expect(writeText).not.toHaveBeenCalled()
  click('Copy link')
  expect(await screen.findByText('Link copied.')).toBeTruthy()
})
