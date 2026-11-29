import {expect, test} from 'vitest';
import {shouldAnnounce} from './whats-new.js';

test('announces a minor or major release, not a patch nor a fresh install', () => {
	expect(shouldAnnounce('0.3.1', '0.4.0')).toBe(true);
	expect(shouldAnnounce('0.4.2', '1.0.0')).toBe(true);
	expect(shouldAnnounce('0.4.0', '0.4.1')).toBe(false);
	expect(shouldAnnounce(undefined, '0.4.0')).toBe(false);
});
