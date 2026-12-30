// The guide's lines. The current line lives unversioned in src/content/docs/guide/ and is copied to its versioned
// canonical URLs (/0.2.x/guide/... and /es/0.2.x/guide/...) at build time; old versions keep their own folder and
// permanent URLs (0.1.2/guide/... and es/0.1.2/guide/...). The landing pages follow the same rule: / and /es/ show the
// current line, and /0.2.x/ and /es/0.2.x/ are the same page by version.
// To launch a patch (0.2.1), update the guide copy, `currentRelease`, the downloads and the landing texts: the 0.2.x
// URLs keep working. To launch a new line (0.3.x), freeze the current guide into 0.2.x/ and make the new one default.

/** Newest first: the order of the version selector. */
export const versions = [
  { id: '0.2.x', label: '0.2.x', beta: false },
  { id: '0.1.2', label: '0.1.2', beta: false },
];

export const defaultVersion = '0.2.x';

/** The release the default line ships today: its download assets and capture set live under this version. */
export const currentRelease = '0.2.0';

/**
 * Where the installers are downloaded from: the current release assets. While a value is null, its "Install"
 * button shows as disabled.
 * @type {{ bananaos: string | null, muos: string | null }}
 */
export const downloads = {
  bananaos: 'https://github.com/pixeladodev/pixelado-party/releases/download/v0.2.0/Install-Pixelado-Party-BananaOS.sh',
  muos: 'https://github.com/pixeladodev/pixelado-party/releases/download/v0.2.0/pixelado-party-0.2.0-muOS.muxapp',
};

export const repoUrl = 'https://github.com/pixeladodev/pixelado-party';

/**
 * The 0.1.2 release is pinned to its own tag: `releases/latest/download/Install-Pixelado-Party.sh` stops existing
 * once a newer release ships its installer under another name, so every 0.1.2 download link must name the v0.1.2
 * assets. A line with no pin (0.2.x) follows `releases/latest`.
 */
export const pinnedReleaseUrl = {
  '0.1.2': `${repoUrl}/releases/tag/v0.1.2`,
};

/** The release page for a version: its pinned tag page, or the latest release. */
export const releaseUrlFor = (version) => pinnedReleaseUrl[version] ?? `${repoUrl}/releases/latest/`;

export const installer012Url = `${repoUrl}/releases/download/v0.1.2/Install-Pixelado-Party.sh`;
export const zip012Url = `${repoUrl}/releases/download/v0.1.2/pixelado-party-0.1.2.zip`;
