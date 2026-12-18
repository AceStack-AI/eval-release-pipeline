import { resolveQuote } from './spans.mjs';

export function auditCriterion(fixture, requirement, result) {
    if (!result || typeof result.awarded !== 'boolean' || !Array.isArray(result.citations)) return { usable:false, reason:'missing_grade' };
    if (!result.awarded) return { usable:true, awarded:false };
    const spans = result.citations.map(citation => resolveQuote(fixture.answer,citation));
    if (!spans.length || spans.some(span => span === null)) return { usable:false, reason:'invalid_span' };
    return { usable:true, awarded:true };
}
