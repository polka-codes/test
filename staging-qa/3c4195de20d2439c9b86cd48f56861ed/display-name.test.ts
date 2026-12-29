import { expect, test } from 'bun:test'
import { formatDisplayName } from './display-name'
test('spaced name', () => expect(formatDisplayName(' Ada ')).toBe('Ada'))
test('plain name', () => expect(formatDisplayName('Ada')).toBe('Ada'))
