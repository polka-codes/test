import { expect, test } from 'bun:test'
import { formatDisplayName } from './display-name'

test('trims spaces around a display name', () => {
  expect(formatDisplayName(' Ada ')).toBe('Ada')
})

test('preserves an already clean display name', () => {
  expect(formatDisplayName('Ada')).toBe('Ada')
})
