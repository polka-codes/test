import { expect, test } from 'bun:test'
import { formatDisplayName } from './display-name'

test('trims surrounding whitespace', () => {
  expect(formatDisplayName(' Ada ')).toBe('Ada')
})

test('leaves a plain name unchanged', () => {
  expect(formatDisplayName('Ada')).toBe('Ada')
})
