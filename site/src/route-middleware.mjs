// Route data for the versioned guide (Starlight route middleware, see astro.config.mjs):
// - the sidebar shows only the version being read, and the prev/next links stay inside it;
// - search indexes the default version only, never the beta (Pagefind skips pages with pagefind: false).
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { defaultVersion } from './versions.mjs';
import { isBeta, versionOfId } from './lib/versions.mjs';

const flatten = (entries) => entries.flatMap((entry) => (entry.type === 'group' ? flatten(entry.entries) : [entry]));

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const version = versionOfId(route.entry.id);

  const group = route.sidebar.find((entry) => entry.type === 'group' && entry.label === version);
  if (group) {
    route.sidebar = group.entries;
    const links = flatten(route.sidebar);
    const index = links.findIndex((link) => link.isCurrent);
    route.pagination = {
      prev: index > 0 ? links[index - 1] : undefined,
      next: index > -1 && index < links.length - 1 ? links[index + 1] : undefined,
    };
  }

  if (version !== defaultVersion || isBeta(version)) route.entry.data.pagefind = false;
});
