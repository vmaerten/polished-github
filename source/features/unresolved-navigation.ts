import * as pageDetect from 'github-url-detection';

import type {Feature} from '../feature-manager.js';
import {t} from '../helpers/i18n.js';

// GitHub's own shortcuts and Refined GitHub's take `j` and `k`, but not their Shift variants
const keys: Record<string, 1 | -1> = {j: 1, k: -1};

/**
 * The index of the thread to jump to, `middles` being each thread's vertical middle in document order. Steps from the
 * `focused` thread, which the last jump focused, or else from the middle of the viewport; wraps around at both ends.
 */
export function pickThread(
	middles: readonly number[],
	viewportMiddle: number,
	focused: number,
	direction: 1 | -1,
): number | undefined {
	if (middles.length === 0) {
		return undefined;
	}

	// Near the bottom of the page the last thread can't be centered, so the viewport alone would keep picking it
	if (focused !== -1) {
		return (focused + direction + middles.length) % middles.length;
	}

	if (direction === 1) {
		const next = middles.findIndex((middle) => middle > viewportMiddle);
		return next === -1 ? 0 : next;
	}

	const previous = middles.findLastIndex((middle) => middle < viewportMiddle);
	return previous === -1 ? middles.length - 1 : previous;
}

// Only the new Files changed page marks its threads this way; a collapsed thread keeps its Resolved label
function unresolvedThreads(): HTMLElement[] {
	return [...document.querySelectorAll<HTMLElement>('[data-marker-id]')].filter(
		(marker) =>
			marker.querySelector('[data-telemetry-action^="pull_requests.thread."]') &&
			![...marker.querySelectorAll('[data-component="Label"]')].some(
				(label) => label.textContent?.trim() === 'Resolved',
			),
	);
}

function isTyping(target: EventTarget | null): boolean {
	return (
		target instanceof HTMLElement && (target.isContentEditable || /^(input|textarea|select)$/i.test(target.tagName))
	);
}

const unresolvedNavigation: Feature = {
	id: 'unresolved-navigation',
	description: t('feature_unresolvedNavigation'),
	include: [pageDetect.isPR],
	init(signal) {
		document.addEventListener(
			'keydown',
			(event) => {
				const direction = keys[event.key.toLowerCase()];
				if (!direction || !event.shiftKey || event.metaKey || event.ctrlKey || event.altKey || isTyping(event.target)) {
					return;
				}

				const threads = unresolvedThreads();
				const middles = threads.map((thread) => {
					const {top, bottom} = thread.getBoundingClientRect();
					return (top + bottom) / 2;
				});
				const focused = threads.findIndex((thread) => thread.contains(document.activeElement));
				const index = pickThread(middles, window.innerHeight / 2, focused, direction);
				if (index === undefined) {
					return;
				}

				event.preventDefault();
				threads[index].scrollIntoView({block: 'center'});
				// Focused, so the next jump steps from it
				threads[index].focus({preventScroll: true});
			},
			{signal},
		);
	},
};

export default unresolvedNavigation;
