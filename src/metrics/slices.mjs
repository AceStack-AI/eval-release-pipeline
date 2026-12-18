import { summarize } from './summary.mjs';

export function sliceMetrics(rows, segments) {
    return Object.fromEntries(segments.map(segment => [segment, summarize(rows.filter(row => row.segment === segment))]));
}
