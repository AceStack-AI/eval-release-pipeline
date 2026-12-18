import assert from 'node:assert/strict';
import { test } from 'node:test';
import { main } from '../src/cli.mjs';

test('the candidate regression in the priority slice holds the release', async () => {
    const report = await main('gate');
    assert.ok(report.aggregate.delta > 0);
    assert.equal(report.decision.state, 'hold');
    assert.ok(report.decision.blockers.some(entry=>entry.segment==='priority' && entry.reason==='quality_regression'));
});
