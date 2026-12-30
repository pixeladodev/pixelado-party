// The two pixel faces every page uses above the fold: preloaded from the head so they are ready before the first
// paint. Their URLs are Vite's content-hashed copies, the same ones fonts.css points at, so nothing downloads twice.
// Pixelado Block is under Vite's inline limit and ships inside the CSS as a data URI (no request, no preload).
import pixelifyMediumUrl from '../fonts/PixelifySans-Medium.woff2?url';
import pixelifyRegularUrl from '../fonts/PixelifySans-Regular.woff2?url';

export const fontPreloads = [pixelifyRegularUrl, pixelifyMediumUrl];
