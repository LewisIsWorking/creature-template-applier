import { describe, expect, it } from 'vitest';
import { summarizeLiveCheck, type LiveCheckResult, type LiveCheckSummary } from '../src/live-check-result.ts';

describe('summarizeLiveCheck', () => {
  it('exports the live-check contract', () => {
    const result: LiveCheckResult = ['ok', true];
    const summary: LiveCheckSummary = summarizeLiveCheck([result]);
    expect(summary).toEqual({ passed: 1, total: 1, exitCode: 0 });
  });

  it('is green when every recorded check passed', () => {
    expect(summarizeLiveCheck([['template applied', true], ['template removed', true]])).toEqual({
      passed: 2,
      total: 2,
      exitCode: 0,
    });
  });

  it('is red when any check failed', () => {
    expect(summarizeLiveCheck([['template applied', true], ['template removed', false]])).toEqual({
      passed: 1,
      total: 2,
      exitCode: 1,
    });
  });

  it('does not report an empty run as green', () => {
    expect(summarizeLiveCheck([])).toEqual({ passed: 0, total: 0, exitCode: 1 });
  });
});