import { readFile } from 'node:fs/promises';

export const parseFixture = async (name, directory) => JSON.parse(await readFile(new URL(name + '.json', directory), 'utf8'));
