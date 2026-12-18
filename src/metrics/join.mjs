import { indexByIdentity, usableDecision, usableLabel } from '../data/schema.mjs';

export function matchCases(cases, baseline, candidate) {
    const labelled = indexByIdentity(cases, 'Labels');
    const left = indexByIdentity(baseline, 'Baseline');
    const right = indexByIdentity(candidate, 'Candidate');
    return [...labelled].map(([caseId, row]) => {
        const before = left.get(caseId);
        const after = right.get(caseId);
        return {
            caseId,
            segment: row.segment,
            labelled: usableLabel(row),
            before: usableDecision(before) && usableLabel(row) ? before.decision === row.label : null,
            after: usableDecision(after) && usableLabel(row) ? after.decision === row.label : null,
        };
    });
}
