import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

describe('minimatch dependency', () => {
    it('uses a patched release for every minimatch lockfile entry', () => {
        expect.assertions(2);
        const lockfile = readFileSync(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8');
        const prefix = '  minimatch@';
        const versions = lockfile
            .split('\n')
            .filter((line) => line.startsWith(prefix) && line.endsWith(':'))
            .map((line) => line.slice(prefix.length, -1).split('.').map(Number));
        expect(versions.length).toBeGreaterThan(0);
        expect(
            versions.every(
                ([major = 0, minor = 0, patch = 0]) => major > 11 || (major === 11 && (minor > 0 || patch >= 12)),
            ),
        ).toBe(true);
    });
});
