// Hidden verifier: after saving an edit (or a stock change) the list must show the
// new values at once, keep search results correct, and keep sending partial PATCH bodies.
import { afterEach, expect, test } from 'vitest'
import { cleanup, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App.jsx'
import { installFakeApi } from './fakeApi.js'

afterEach(cleanup)

async function openEdit(user, sku) {
  await user.click(screen.getByRole('button', { name: `edit ${sku}` }))
  return screen.getByRole('dialog', { name: `edit ${sku}` })
}

async function setField(user, dialog, label, value) {
  const input = within(dialog).getByLabelText(label)
  await user.clear(input)
  if (value !== '') await user.type(input, value)
}

function patches(calls) {
  return calls.filter((c) => c.method === 'PATCH')
}

function rowText(id) {
  return ['name', 'category', 'price', 'qty'].map((k) => screen.getByTestId(`${k}-${id}`).textContent)
}

test('saving a new price shows it in the list immediately', async () => {
  const user = userEvent.setup()
  const { calls } = installFakeApi()
  render(<App />)
  await screen.findByTestId('item-row-2')
  const others = [1, 3, 4].map(rowText)
  const dialog = await openEdit(user, 'SKU-0002')
  await setField(user, dialog, 'price', '4.5')
  await user.click(within(dialog).getByRole('button', { name: 'Save' }))
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  await waitFor(() => expect(screen.getByTestId('price-2').textContent).toBe('4.50'))
  expect(screen.getByTestId('name-2').textContent).toBe('Spiral Notebook A5')
  expect(screen.getByTestId('category-2').textContent).toBe('Stationery')
  expect([1, 3, 4].map(rowText)).toEqual(others)
  expect(patches(calls)).toHaveLength(1)
  expect(patches(calls)[0].body).toEqual({ price: 4.5 })
})

test('two edits in a row are both reflected', async () => {
  const user = userEvent.setup()
  installFakeApi()
  render(<App />)
  await screen.findByTestId('item-row-3')
  let dialog = await openEdit(user, 'SKU-0003')
  await setField(user, dialog, 'reorder level', '1')
  await user.click(within(dialog).getByRole('button', { name: 'Save' }))
  await waitFor(() => expect(screen.getByTestId('qty-3').className).toBe(''))
  dialog = await openEdit(user, 'SKU-0003')
  expect(within(dialog).getByLabelText('reorder level').value).toBe('1')
  await setField(user, dialog, 'name', 'Watering Can 10L')
  await user.click(within(dialog).getByRole('button', { name: 'Save' }))
  await waitFor(() => expect(screen.getByTestId('name-3').textContent).toBe('Watering Can 10L'))
  expect(screen.getByTestId('qty-3').className).toBe('')
})

test('clearing the category sends null and shows a dash', async () => {
  const user = userEvent.setup()
  const { calls } = installFakeApi()
  render(<App />)
  await screen.findByTestId('item-row-4')
  const dialog = await openEdit(user, 'SKU-0004')
  await setField(user, dialog, 'category', '')
  await user.click(within(dialog).getByRole('button', { name: 'Save' }))
  await waitFor(() => expect(screen.getByTestId('category-4').textContent).toBe('—'))
  expect(patches(calls)[0].body).toEqual({ category: null })
})

test('a renamed item leaves the search results when it no longer matches', async () => {
  const user = userEvent.setup()
  installFakeApi()
  render(<App />)
  await screen.findByTestId('item-row-1')
  await user.type(screen.getByLabelText('search'), 'pen')
  expect(screen.getByTestId('item-row-1')).toBeTruthy()
  expect(screen.queryByTestId('item-row-2')).toBeNull()
  const dialog = await openEdit(user, 'SKU-0001')
  await setField(user, dialog, 'name', 'Marker Red')
  await user.click(within(dialog).getByRole('button', { name: 'Save' }))
  await waitFor(() => expect(screen.queryByTestId('item-row-1')).toBeNull())
  expect(screen.getByTestId('empty')).toBeTruthy()
  await user.clear(screen.getByLabelText('search'))
  await user.type(screen.getByLabelText('search'), 'marker')
  expect(screen.getByTestId('name-1').textContent).toBe('Marker Red')
})

test('stock buttons update the quantity and low-stock mark at once', async () => {
  const user = userEvent.setup()
  installFakeApi()
  render(<App />)
  await screen.findByTestId('item-row-2')
  for (let i = 0; i < 7; i++) {
    await user.click(screen.getByRole('button', { name: 'sell one SKU-0002' }))
  }
  await waitFor(() => expect(screen.getByTestId('qty-2').textContent).toBe('5'))
  expect(screen.getByTestId('qty-2').className).toBe('low')
  await user.click(screen.getByRole('button', { name: 'restock one SKU-0003' }))
  await waitFor(() => expect(screen.getByTestId('qty-3').textContent).toBe('4'))
})

test('refused stock change shows an error and keeps the row', async () => {
  const user = userEvent.setup()
  installFakeApi()
  render(<App />)
  await screen.findByTestId('item-row-4')
  await user.click(screen.getByRole('button', { name: 'sell one SKU-0004' }))
  expect((await screen.findByRole('alert')).textContent).toMatch(/409/)
  expect(screen.getByTestId('qty-4').textContent).toBe('0')
})

test('unchanged form sends nothing; activity log refreshes after a save', async () => {
  const user = userEvent.setup()
  const { calls } = installFakeApi()
  render(<App />)
  await screen.findByTestId('item-row-1')
  let dialog = await openEdit(user, 'SKU-0001')
  await user.click(within(dialog).getByRole('button', { name: 'Save' }))
  expect(patches(calls)).toHaveLength(0)
  dialog = await openEdit(user, 'SKU-0001')
  await setField(user, dialog, 'description', 'blue ink')
  await user.click(within(dialog).getByRole('button', { name: 'Save' }))
  await waitFor(() => expect(screen.getByTestId('logs').textContent).toMatch(/#1 update: changed: description/))
  expect(patches(calls)[0].body).toEqual({ description: 'blue ink' })
})

test('search still filters by name and SKU', async () => {
  const user = userEvent.setup()
  installFakeApi()
  render(<App />)
  await screen.findByTestId('item-row-1')
  await user.type(screen.getByLabelText('search'), 'sku-0003')
  expect(screen.getAllByTestId(/^item-row-/)).toHaveLength(1)
  await user.clear(screen.getByLabelText('search'))
  expect(screen.getAllByTestId(/^item-row-/)).toHaveLength(4)
})
