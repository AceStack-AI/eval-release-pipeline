import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseFixture } from './data/read.mjs';
import { evaluate } from './app/evaluate.mjs';
import { auditGrades } from './audit/report.mjs';

export async function main(command, directory = new URL('../fixtures/', import.meta.url)) {
    if (command === 'audit') return auditGrades(await parseFixture('grade-cases', directory));
    if (command === 'gate') {
        const [labels,baseline,candidate,policy] = await Promise.all(
            ['labels','baseline','candidate','policy'].map(name => parseFixture(name,directory)));
        return evaluate({labels,baseline,candidate,policy});
    }
    throw new TypeError('Choose a report: gate or audit.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
    try {
        console.log(JSON.stringify(await main(process.argv[2]),null,2));
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}
