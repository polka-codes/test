import { expect, test } from 'bun:test'
import { formatDisplayName } from './display-name'

test('trims spacing around a display name', () => {
  expect(formatDisplayName(' Ada ')).toBe('Ada')
})

test('keeps an already clean display name unchanged', () => {
  expect(formatDisplayName('Ada')).toBe('Ada')
})
