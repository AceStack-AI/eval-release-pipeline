import { auditCriterion } from './audit-criterion.mjs';

export function auditGrades(cases) {
    return cases.map(fixture => {
        const criteria = fixture.requirements.map(requirement => ({
            id:requirement.id,
            ...auditCriterion(fixture,requirement,fixture.grade[requirement.id]),
        }));
        return { id:fixture.id, criteria, state:criteria.every(item => item.usable) ? 'usable' : 'needs_review' };
    });
}
