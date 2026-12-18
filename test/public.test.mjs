import assert from 'node:assert/strict';
import { test } from 'node:test';
import { main } from '../src/cli.mjs';

test('a verbatim quote for a different requirement does not support the current grade', async () => {
    const states = await main('audit');
    assert.equal(states.find(row=>row.id==='valid').state,'usable');
    const swapped = states.find(row=>row.id==='swapped');
    assert.equal(swapped.state,'needs_review');
    assert.ok(swapped.criteria.every(item=>!item.usable));
});
