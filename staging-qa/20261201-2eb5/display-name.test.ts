import { expect, test } from 'bun:test';
import { formatDisplayName } from './display-name';

test('trims surrounding whitespace', () => {
  expect(formatDisplayName(' Ada ')).toBe('Ada');
});

test('preserves a plain name', () => {
  expect(formatDisplayName('Ada')).toBe('Ada');
});
