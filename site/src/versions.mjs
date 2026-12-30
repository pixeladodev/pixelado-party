// The guide's versions. Each one has its own folder and permanent URLs: /0.1.2/guide/... and /0.2.0/guide/...
// To launch a version, set its `beta` to false and `defaultVersion` to its id. Nothing else changes: the old
// /guide/ URLs redirect to the default version, and the landing page follows it.

/** Newest first: the order of the version selector. */
export const versions = [
  { id: '0.2.0', label: '0.2.0', beta: true },
  { id: '0.1.2', label: '0.1.2', beta: false },
];

export const defaultVersion = '0.1.2';

/**
 * Where each beta installer is downloaded from. While a value is null, its "Install" button shows as disabled
 * ("Coming soon"); set a URL to turn it on. Nothing else changes.
 * The beta files these URLs must point at (build/channel.sh, build/install-onefile.sh, build/package-muos.sh):
 * BananaOS `Install-Pixelado-Party-Beta-BananaOS.sh`; muOS `pixelado-party-0.2.0-beta.3-muOS.muxapp`. Set the version with
 * the file name when the release is cut.
 * @type {{ bananaos: string | null, muos: string | null }}
 */
export const downloads = {
  bananaos: null,
  muos: null,
};

export const repoUrl = 'https://github.com/pixeladodev/pixelado-party';

/**
 * The 0.1.2 release is pinned to its own tag: `releases/latest/download/Install-Pixelado-Party.sh` stops existing
 * once a newer release ships its installer under another name, so every 0.1.2 download link must name the v0.1.2
 * assets. A version with no pin follows `releases/latest` (the 0.2.0 landing once it is out).
 */
export const pinnedReleaseUrl = {
  '0.1.2': `${repoUrl}/releases/tag/v0.1.2`,
};

/** The release page for a version: its pinned tag page, or the latest release. */
export const releaseUrlFor = (version) => pinnedReleaseUrl[version] ?? `${repoUrl}/releases/latest/`;

export const installer012Url = `${repoUrl}/releases/download/v0.1.2/Install-Pixelado-Party.sh`;
export const zip012Url = `${repoUrl}/releases/download/v0.1.2/pixelado-party-0.1.2.zip`;
