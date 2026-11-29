/** The features to flag as new. Without a `seen` list, a fresh install, it flags none. */
export function newFeatures(ids: readonly string[], seen: readonly string[] | undefined): Set<string> {
	const known = seen ?? ids;
	return new Set(ids.filter((id) => !known.includes(id)));
}

/** The features the user sees in the options for the first time; they all count as seen from the next visit. */
export async function takeNewFeatures(ids: readonly string[]): Promise<Set<string>> {
	const {seenFeatures} = (await chrome.storage.local.get('seenFeatures')) as {seenFeatures?: string[]};
	await chrome.storage.local.set({seenFeatures: ids});
	return newFeatures(ids, seenFeatures);
}
