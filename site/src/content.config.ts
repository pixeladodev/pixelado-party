import { defineCollection } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { isAbsolute, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

// Keep the folder names as written: the guide versions are folders such as "0.1.2", and Astro's default ids would
// drop their dots (0.1.2 -> 012). The id is the file's path without its extension; index files take the folder's.
const generateId = ({ entry, base }: { entry: string; base: URL }) => {
  const file = entry.startsWith('file:') ? fileURLToPath(entry) : entry;
  const path = isAbsolute(file) ? relative(fileURLToPath(base), file) : file;
  return path.replace(/\\/g, '/').replace(/\.(md|mdx)$/, '').replace(/(^|\/)index$/, '');
};

export const collections = {
  docs: defineCollection({ loader: docsLoader({ generateId }), schema: docsSchema() }),
};
