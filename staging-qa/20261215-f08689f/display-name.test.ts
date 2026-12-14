import { expect, test } from 'bun:test';
import { formatDisplayName } from './display-name';

test('trims surrounding spaces', () => {
  expect(formatDisplayName(' Ada ')).toBe('Ada');
});

test('preserves a name without spaces', () => {
  expect(formatDisplayName('Ada')).toBe('Ada');
});
