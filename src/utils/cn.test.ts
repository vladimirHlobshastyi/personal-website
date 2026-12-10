import { describe, expect, it } from 'vitest';
import { cn } from './cn';

describe('cn', () => {
  it('combines strings, conditional classes, and arrays', () => {
    expect(cn('base', false && 'hidden', ['active', null])).toBe('base active');
  });
});
