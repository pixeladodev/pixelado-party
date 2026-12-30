// Helpers for the versioned guide. Routes are Starlight entry ids: "guide/install" and "es/guide/install" for the
// current line, "0.1.2/guide/install" and "es/0.1.2/guide/install" for an old version.
import { defaultVersion, versions } from '../versions.mjs';

const VERSION_SEGMENT = /(^|\/)(\d+\.\d+\.(?:\d+|x))\//;

/** The version an entry id belongs to, or the default version for pages outside the guide (404). */
export function versionOfId(id) {
  const match = VERSION_SEGMENT.exec(id);
  const found = match && versions.find((v) => v.id === match[2]);
  return found ? found.id : defaultVersion;
}

export function isBeta(version) {
  return versions.find((v) => v.id === version)?.beta === true;
}

/**
 * The entry id of the same page in another version. The default version has no version segment in its ids. When
 * that page does not exist there, the guide's index of that version is returned.
 */
export function counterpartId(id, targetVersion, existingIds) {
  const langPrefix = id.startsWith('es/') ? 'es/' : '';
  let rest = id.slice(langPrefix.length);
  const match = /^(\d+\.\d+\.(?:\d+|x))\//.exec(rest);
  if (match) rest = rest.slice(match[0].length);
  const versionPrefix = targetVersion === defaultVersion ? '' : `${targetVersion}/`;
  const swapped = `${langPrefix}${versionPrefix}${rest}`;
  if (existingIds.has(swapped)) return swapped;
  return `${langPrefix}${versionPrefix}guide`;
}

/** The URL of an entry id: Starlight's ids map to paths with a trailing slash. */
export function hrefOfId(id) {
  return `/${id.replace(/\/index$/, '')}/`;
}
