// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import App from '../src/App'

const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))

function openApp() {
  const { container } = render(<App />)
  // jsdom lacks native modal focus containment. Exercise that separately in Chrome.
  const dialog = container.querySelector('dialog')!
  dialog.showModal = () => { dialog.open = true }
  dialog.close = () => {
    dialog.open = false
    dialog.dispatchEvent(new Event('close'))
  }
}

afterEach(() => {
  cleanup()
  window.history.replaceState(null, '', '/')
  localStorage.removeItem('price-of-a-clue.progress')
})

it('opens the five numbered chapters and lists the laboratory separately', () => {
  openApp()
  expect(screen.queryByRole('button', { name: /theme/i })).toBeNull()
  click('Chapters')
  const menu = within(screen.getByRole('dialog', { name: 'Chapters' }))
  expect(document.activeElement).toBe(menu.getByRole('button', { name: 'Close drawer' }))
  const chapters = within(menu.getByRole('navigation'))
  expect(chapters.getAllByRole('button').map(b => b.textContent)).toEqual([
    'Title page', 'Prologue: The Dealer',
    'I. First Look', 'II. The Short Round', 'III. One More Clue', 'IV. The Unlock', 'V. Set the Spread', 'Progress records', 'Research Laboratory',
  ])
  expect(menu.getByRole('button', { name: 'Research Laboratory' })).toBeTruthy()
  expect(menu.queryByRole('link', { name: /Laboratory/ })).toBeNull()
  click('IV. The Unlock')
  expect(screen.queryByRole('dialog')).toBeNull()
  expect(screen.getByRole('button', { name: 'Buy clue 1 · 5 points' })).toBeTruthy()
})

it('keeps a paid challenge intact across progress and current-chapter navigation', () => {
  const url = '?v=1&level=second_clue&seed=26'
  window.history.replaceState(null, '', '/' + url)
  openApp()
  click('Buy clue 1 · 3 points')
  click('Progress')
  expect(screen.getByRole('dialog', { name: 'Progress records' })).toBeTruthy()
  click('Close drawer')
  click('Chapters')
  click('III. One More Clue')
  expect(window.location.search).toBe(url)
  expect(screen.getByText('Fees paid · 3 points')).toBeTruthy()
  expect(screen.getByText('You won 12 points')).toBeTruthy()
  click('Choose A')
  expect(screen.getByText('Net score · 0 − 3 = -3 points')).toBeTruthy()
})

it('can leave a challenge for practice and return to an unplayed scored chapter', () => {
  window.history.replaceState(null, '', '/?v=1&level=second_clue&seed=0')
  openApp()
  click('Chapters')
  click('Prologue: The Dealer')
  expect(window.location.search).toBe('')
  click('Skip example')
  click('Market A')
  click('Chapters')
  click('II. The Short Round')
  expect(screen.getByText('Fees paid · 0 points')).toBeTruthy()
  click('Back to start')
  click('Progress')
  expect(document.activeElement).toBe(screen.getByText('Your progress'))
  expect(screen.getByText('First attempts · 0 · 0 net points')).toBeTruthy()
})
