import {expect, test} from 'vitest';
import {pickThread} from './unresolved-navigation.js';

const middles = [-300, 400, 1200];

test('jumps to the nearest thread below or above the middle of the viewport', () => {
	expect(pickThread(middles, 0, -1, 1)).toBe(1);
	expect(pickThread(middles, 0, -1, -1)).toBe(0);
	expect(pickThread(middles, 1500, -1, 1)).toBe(0);
	expect(pickThread([], 400, -1, 1)).toBeUndefined();
});

test('steps from the focused thread, even one the viewport could not center, and wraps around', () => {
	expect(pickThread(middles, 400, 2, 1)).toBe(0);
	expect(pickThread(middles, 400, 0, -1)).toBe(2);
	expect(pickThread(middles, 400, 1, 1)).toBe(2);
});
