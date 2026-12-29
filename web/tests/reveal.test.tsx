// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import App from '../src/App'

const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const tap = (name: string, x: number) =>
  fireEvent.click(screen.getByRole('button', { name }), { detail: 1, clientX: x, clientY: 100 })

beforeEach(() => {
  window.history.replaceState(null, '', '/?v=1&level=second_clue&seed=26')
  // jsdom lacks native dialogs. Chrome checks cover focus containment and Escape.
  Object.assign(HTMLDialogElement.prototype, {
    showModal(this: HTMLDialogElement) { this.open = true },
    close(this: HTMLDialogElement) {
      this.open = false
      this.dispatchEvent(new Event('close'))
    },
  })
})

afterEach(() => {
  cleanup()
  Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal')
  Reflect.deleteProperty(HTMLDialogElement.prototype, 'close')
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  localStorage.clear()
  window.history.replaceState(null, '', '/')
})

it.each(['Break the wax seal', 'Skip reveal'])('guards repeated taps during %s and return', action => {
  render(<App />)
  tap('Buy clue 1 · 3 points', 50)
  tap(action, 50)
  expect(screen.queryByText('You won 12 points')).toBeNull()
  tap(action, 100)
  expect(screen.getByText('You won 12 points')).toBeTruthy()
  tap('Return to the round', 100)
  expect(screen.getByRole('dialog')).toBeTruthy()
  tap('Return to the round', 150)
  tap('Buy clue 2 · 1 point', 150)
  tap('Choose B', 150)
  expect(screen.getByText('Fees paid · 3 points')).toBeTruthy()
  expect(screen.getByRole('article')).toBe(document.activeElement)
  click('Buy clue 2 · 1 point')
  expect(screen.queryByText('Break the seal')).toBeNull()
  expect(screen.getByText('Paid 1 point · Total fees 4 points')).toBeTruthy()
  click('Return to the round')
  expect(screen.getAllByRole('article')).toHaveLength(2)
})

it('keeps evidence available if the modal cannot open', () => {
  HTMLDialogElement.prototype.showModal = () => { throw new Error('modal unavailable') }
  render(<App />)
  click('Buy clue 1 · 3 points')
  expect(screen.getByText('You won 12 points')).toBeTruthy()
  expect(screen.queryByRole('dialog')).toBeNull()
})

it('supports reduced motion and keeps the grade and both settlements while scrubbing', () => {
  vi.stubGlobal('matchMedia', () => ({ matches: true }))
  render(<App />)
  click('Buy clue 1 · 3 points')
  expect(screen.queryByRole('dialog')).toBeNull()
  click('Choose A')
  click('Compare both markets and strategies')
  const slider = screen.getByRole('slider')
  fireEvent.change(slider, { target: { value: '1' } })
  expect(slider.getAttribute('aria-valuetext')).toContain('A -11 net points')
  expect(screen.getByText('-3 net points')).toBeTruthy()
  expect(screen.getByText('+57 net points')).toBeTruthy()
  expect(screen.getByRole('heading', { name: 'Points forgone · 0.00' })).toBeTruthy()
})

it('remembers independent audio preferences and mute without starting on mount', () => {
  const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
  const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
  const first = render(<App />)
  click('Sound')
  expect(play).not.toHaveBeenCalled()
  fireEvent.click(screen.getByLabelText('Piano music'))
  expect(play.mock.instances[0].src).toContain('/audio/piano.m4a')
  fireEvent.change(screen.getByLabelText('Piano music volume'), { target: { value: '14' } })
  click('Mute all')
  expect(pause).toHaveBeenCalled()
  first.unmount()
  play.mockClear()
  render(<App />)
  click('Sound')
  expect(screen.getByLabelText<HTMLInputElement>('Piano music').checked).toBe(true)
  expect(screen.getByLabelText<HTMLInputElement>('Sound effects').checked).toBe(false)
  expect(screen.getByLabelText<HTMLInputElement>('Piano music volume').value).toBe('14')
  fireEvent.click(screen.getByLabelText('Sound effects'))
  expect(play).not.toHaveBeenCalled()
  click('Unmute audio')
  expect(play).toHaveBeenCalled()
})

it('allows a complete round when media playback is rejected', async () => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockRejectedValue(new Error('blocked'))
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
  render(<App />)
  click('Sound')
  fireEvent.click(screen.getByLabelText('Sound effects'))
  expect(await screen.findByText(/Some audio could not play/)).toBeTruthy()
  click('Close drawer')
  click('Buy clue 1 · 3 points')
  click('Skip reveal')
  click('Return to the round')
  click('Choose A')
  expect(screen.getByText('Net score · 0 − 3 = -3 points')).toBeTruthy()
})

it('accepts a deliberate second inline purchase at the same viewport position', () => {
  vi.stubGlobal('matchMedia', () => ({ matches: true }))
  render(<App />)
  tap('Buy clue 1 · 3 points', 90)
  tap('Buy clue 2 · 1 point', 90)
  expect(screen.getByText('Fees paid · 4 points')).toBeTruthy()
  expect(screen.getAllByRole('article')).toHaveLength(2)
})
