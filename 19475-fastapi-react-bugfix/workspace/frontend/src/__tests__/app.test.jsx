// Existing UI tests. They cover behaviour that already works.
import { afterEach, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App.jsx'
import { installFakeApi } from './fakeApi.js'

afterEach(cleanup)

test('loads and shows items', async () => {
  installFakeApi()
  render(<App />)
  expect(await screen.findByTestId('item-row-1')).toBeTruthy()
  expect(screen.getByTestId('price-2').textContent).toBe('3.25')
  expect(screen.getByTestId('qty-3').className).toBe('low')
})

test('search filters by name', async () => {
  installFakeApi()
  render(<App />)
  await screen.findByTestId('item-row-1')
  await userEvent.type(screen.getByLabelText('search'), 'note')
  expect(screen.queryByTestId('item-row-1')).toBeNull()
  expect(screen.getByTestId('item-row-2')).toBeTruthy()
})
