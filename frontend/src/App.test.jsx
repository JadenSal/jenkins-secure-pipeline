import { afterEach, expect, test, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import App from './App.jsx'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test('shows SUCCESS and the id from the backend', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ message: 'SUCCESS', id: 'test-id' })
  }))
  render(<App />)
  expect(await screen.findByText('SUCCESS')).toBeTruthy()
  expect(screen.getByText('test-id')).toBeTruthy()
})

test('shows a safe message when the backend is down', async () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('internal detail')))
  render(<App />)
  expect(await screen.findByText('Could not reach the backend')).toBeTruthy()
  expect(screen.queryByText('internal detail')).toBeNull()
})
