export function summarize(rows) {
    const comparable = rows.filter(row => row.before !== null && row.after !== null);
    const baselineCorrect = comparable.filter(row => row.before).length;
    const candidateCorrect = comparable.filter(row => row.after).length;
    const regressions = comparable.filter(row => row.before && !row.after).map(row => row.caseId);
    return {
        expected: rows.length,
        labelled: rows.filter(row => row.labelled).length,
        comparable: comparable.length,
        candidateCorrect,
        baselineCorrect,
        missingComparisons: rows.filter(row => row.before === null || row.after === null).map(row => row.caseId),
        regressions,
        delta: comparable.length ? (candidateCorrect - baselineCorrect) / comparable.length : null,
    };
}
