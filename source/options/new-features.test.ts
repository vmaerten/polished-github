import {expect, test} from 'vitest';
import {newFeatures} from './new-features.js';

const ids = ['diff-stats', 'quick-approvals', 'next-feature'];

test('flags the features missing from the seen list, and none on a fresh install', () => {
	expect(newFeatures(ids, ['diff-stats', 'quick-approvals'])).toEqual(new Set(['next-feature']));
	expect(newFeatures(ids, undefined)).toEqual(new Set());
});
