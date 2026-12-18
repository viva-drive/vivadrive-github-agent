import { describe, it, expect } from 'vitest';
import { pullRefspec } from '../../src/github/workspace.js';

describe('checking out a pull request by number', () => {
  it('fetches refs/pull/<n>/head, which exists in the base repo even for a fork', () => {
    expect(pullRefspec(196)).toEqual({ refspec: 'pull/196/head:forge-pr-196', branch: 'forge-pr-196' });
  });

  it('falls back to the branch name when there is no pull request', () => {
    expect(pullRefspec(undefined)).toBeNull();
  });

  it('refuses anything that is not a positive whole number', () => {
    for (const bad of [0, -1, 1.5, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => pullRefspec(bad), String(bad)).toThrow();
    }
  });
});
