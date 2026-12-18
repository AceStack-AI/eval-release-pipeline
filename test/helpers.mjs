export function quote(answer, text) {
    const start = answer.indexOf(text);
    if (start < 0) throw new Error('Fixture text not found');
    return { start, end:start + text.length, quote:text };
}

export const row = (caseId, segment, label) => ({caseId, segment, label});
export const prediction = (caseId, decision) => ({caseId, decision});
