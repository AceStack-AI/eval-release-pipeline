export function releaseDecision(aggregate, slices, policy) {
    const blockers = [];
    if (aggregate.comparable < policy.minimumComparable) blockers.push({ segment:'all', reason:'missing_evidence' });
    if (aggregate.delta !== null && aggregate.delta < policy.minDelta) blockers.push({ segment:'all', reason:'quality_regression' });
    return { state:blockers.length ? 'hold' : 'approve', blockers };
}
