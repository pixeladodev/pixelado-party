// Resolves the landing's captures against the files copied into public/. The single-screen form is 720x480, the
// two-screen (RG DS) form is portrait 640x960. With `vga`, the single-screen form is the RG40XXH's: 640x480, `-vga`. A capture with no form at all fails the build.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Lang } from '../data/home';
import type { ResolvedShot, Shot } from '../data/beta-home';

export const shotForms = (shot: Shot, lang: Lang, version: string, vga = false): ResolvedShot[] => {
  const srcFor = (name: string, kind: ResolvedShot['kind']) =>
    `/assets/images/guide/${version}/${name}-${lang}${kind === 'dual' ? '-dual' : vga ? '-vga' : ''}.png`;
  const candidates = [
    { name: shot.name, alt: shot.alt },
    ...(shot.fallback ? [{ name: shot.fallback, alt: shot.fallbackAlt ?? shot.alt }] : []),
  ];
  const forms = (['single', 'dual'] as const).flatMap((kind) => {
    const found = candidates.find((candidate) => existsSync(join(process.cwd(), 'public', srcFor(candidate.name, kind))));
    if (!found) return [];
    const [width, height] = kind === 'dual' ? [640, 960] : vga ? [640, 480] : [720, 480];
    return [{ kind, src: srcFor(found.name, kind), alt: found.alt, width, height }];
  });
  if (!forms.length) throw new Error(`The capture "${shot.name}" (${lang}) has no image in assets/images/guide/${version}/`);
  return forms;
};
