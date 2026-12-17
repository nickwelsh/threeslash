import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

test('the lockfile excludes affected Vite 8.3 releases', () => {
    const lockfile = readFileSync(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8');
    const packages = lockfile.split('\nsnapshots:')[0] ?? '';
    const versions = Array.from(
        packages.matchAll(/^ {2}vite@(?<version>\d+\.\d+\.\d+):$/gmu),
        (match) => match.groups?.['version'],
    );

    expect(versions.length).toBeGreaterThan(0);
    expect(versions.filter((version) => /^8\.3\.[0-7]$/u.test(version ?? ''))).toStrictEqual([]);
});
