export function indexByIdentity(rows, name) {
    const indexed = new Map();
    for (const row of rows) {
        if (typeof row.caseId !== 'string' || !row.caseId.trim() || indexed.has(row.caseId)) {
            throw new TypeError(name + ' has a missing or duplicate case ID.');
        }
        indexed.set(row.caseId, row);
    }
    return indexed;
}

export const usableLabel = row => row?.label === true || row?.label === false;
export const usableDecision = row => row?.decision === true || row?.decision === false;
