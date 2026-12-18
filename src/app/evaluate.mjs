import { matchCases } from '../metrics/join.mjs';
import { summarize } from '../metrics/summary.mjs';
import { sliceMetrics } from '../metrics/slices.mjs';
import { releaseDecision } from '../policy/gate.mjs';

export function evaluate({ labels, baseline, candidate, policy }) {
    const matched = matchCases(labels, baseline, candidate);
    const aggregate = summarize(matched);
    const slices = sliceMetrics(matched, policy.requiredSegments);
    return { aggregate,slices,decision:releaseDecision(aggregate,slices,policy) };
}
