// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import App from '../src/App'

it('opens practice from Start and returns to the landing page', () => {
  render(<App />)
  expect(screen.getByRole('heading', { name: 'How to play' })).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Start' }))
  expect(screen.getByRole('heading', { name: 'Practice' })).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Back to start' }))
  expect(screen.getByRole('button', { name: 'Start' })).toBeTruthy()
})
