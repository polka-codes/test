import { expect, test } from 'bun:test'
import { formatDisplayName } from './display-name'

test('trims both leading and trailing spaces', () => {
  expect(formatDisplayName(' Ada ')).toBe('Ada')
})

test('keeps a plain name unchanged', () => {
  expect(formatDisplayName('Ada')).toBe('Ada')
})
