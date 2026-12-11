import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('workspace dependency security', () => {
    it('excludes cross-spawn 7.0 releases affected by GHSA-ghv9-86vm-4v8m', { timeout: 1000 }, () => {
        expect.assertions(1);
        const lock = readFileSync(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8');
        expect(lock).not.toContain('  cross-spawn@7.0.');
    });
});
