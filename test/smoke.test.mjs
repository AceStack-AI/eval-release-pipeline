import assert from 'node:assert/strict';
import { test } from 'node:test';
import { main } from '../src/cli.mjs';
import { matchCases } from '../src/metrics/join.mjs';
import { resolveQuote } from '../src/audit/spans.mjs';
import { prediction, quote, row } from './helpers.mjs';

test('metrics use case identity and preserve unlabelled evidence', () => {
    const result = matchCases([row('b','priority',null),row('a','standard',true)],
        [prediction('a',true),prediction('b',false)], [prediction('a',false),prediction('b',true)]);
    assert.deepEqual(result.map(item=>[item.caseId,item.before,item.after]),[['b',null,null],['a',true,false]]);
});

test('rejects invalid coordinates and accepts exact evidence', () => {
    const answer='The evaluator freezes the split.';
    const cited=quote(answer,'freezes the split');
    assert.equal(resolveQuote(answer,cited).quote,'freezes the split');
    assert.equal(resolveQuote(answer,{...cited,start:cited.start-1}),null);
});

test('CLI emits independent decision and audit reports from synthetic fixtures', async () => {
    const gate=await main('gate');
    assert.ok(gate.aggregate.comparable > 0);
    const audit=await main('audit');
    assert.ok(audit.some(record=>record.id==='valid'));
});
