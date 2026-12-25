// Helpers for the versioned guide. Routes are Starlight entry ids: "0.1.2/guide/install", "es/0.2.0/guide/".
import { defaultVersion, versions } from '../versions.mjs';

const VERSION_SEGMENT = /(^|\/)(\d+\.\d+\.\d+)\//;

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
 * The entry id of the same page in another version. When that page does not exist there, the guide's index
 * of that version is returned.
 */
export function counterpartId(id, targetVersion, existingIds) {
  const from = versionOfId(id);
  const swapped = id.replace(VERSION_SEGMENT, `$1${targetVersion}/`);
  if (existingIds.has(swapped)) return swapped;
  const langPrefix = id.startsWith('es/') ? 'es/' : '';
  return `${langPrefix}${targetVersion}/guide`;
}

/** The URL of an entry id: Starlight's ids map to paths with a trailing slash. */
export function hrefOfId(id) {
  return `/${id.replace(/\/index$/, '')}/`;
}
