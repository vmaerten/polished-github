import {showNotice} from './github-helpers/toast.js';
import {t} from './helpers/i18n.js';

const changelogUrl = 'https://polished-github.vmaerten.fr/changelog/';

function majorMinor(version: string): string {
	return version.split('.').slice(0, 2).join('.');
}

/** Announces a minor or major release only: a patch has no new feature to show, and a fresh install no update. */
export function shouldAnnounce(previous: string | undefined, current: string): boolean {
	if (previous === undefined) {
		return false;
	}

	return majorMinor(previous) !== majorMinor(current);
}

/** Shows a toast linking to the changelog on the first github.com page after an update that brings features. */
export async function announceUpdate(): Promise<void> {
	const {version} = chrome.runtime.getManifest();
	const {lastSeenVersion} = (await chrome.storage.local.get('lastSeenVersion')) as {lastSeenVersion?: string};
	if (lastSeenVersion === version) {
		return;
	}

	// Saved before showing, so a second tab opened meanwhile doesn't show it again
	await chrome.storage.local.set({lastSeenVersion: version});
	if (shouldAnnounce(lastSeenVersion, version)) {
		showNotice(t('whatsNew_updated', version), {label: t('whatsNew_link'), url: changelogUrl});
	}
}
