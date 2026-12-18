export function resolveQuote(answer, citation) {
    const { start, end, quote } = citation ?? {};
    if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end <= start || end > answer.length) return null;
    if (typeof quote !== 'string' || quote.length > 600 || answer.slice(start,end) !== quote || !quote.trim()) return null;
    return { start, end, quote };
}

export function inside(span, allowed) {
    return span.start >= allowed.start && span.end <= allowed.end;
}
