import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('workspace dependency security', () => {
    it('excludes cross-spawn releases affected by the Windows advisories', { timeout: 1000 }, () => {
        expect.assertions(1);
        const lock = readFileSync(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8');
        expect(lock).not.toMatch(/^ {2}cross-spawn@(?:7\.0\.\d+|7\.1\.0)(?:[-:]|$)/mu);
    });
});
