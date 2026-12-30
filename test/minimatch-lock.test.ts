import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('minimatch security lockfile', () => {
    it('keeps every minimatch and nonrecursive matcher at a patched version', () => {
        expect.hasAssertions();

        const lock = readFileSync(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8');
        const minimatch = [...lock.matchAll(/^ {2}minimatch@(?<major>\d+)\.(?<minor>\d+)\.(?<patch>\d+):/gmu)];
        const matcher = [
            ...lock.matchAll(/^ {2}'@isaacs\/nonrecursive-glob-match@(?<major>\d+)\.(?<minor>\d+)\.(?<patch>\d+)':/gmu),
        ];

        expect(minimatch.length).toBeGreaterThan(0);
        expect(matcher.length).toBeGreaterThan(0);

        for (const match of minimatch) {
            const { major, minor, patch } = match.groups ?? {};
            expect(Number(major) > 11 || (Number(major) === 11 && (Number(minor) > 0 || Number(patch) >= 31))).toBe(
                true,
            );
        }

        for (const match of matcher) {
            const { major, minor, patch } = match.groups ?? {};
            expect(
                Number(major) > 1 ||
                    (Number(major) === 1 && (Number(minor) > 1 || (Number(minor) === 1 && Number(patch) >= 11))),
            ).toBe(true);
        }
    }, 10_000);
});
