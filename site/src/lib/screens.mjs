// The visitor's screen layout choice: "single" (one screen) or "dual" (two screens). One choice for the whole
// site, kept in localStorage; `?screens=dual` (or `=single`) on the URL wins and is stored. The inline script
// below runs in <head>, before the first paint, and sets `data-screens` on <html>; the CSS hides the form that
// was not chosen. Without JavaScript there is no attribute on the guide pages (both forms show, as before) and
// the beta landing renders `data-screens="dual"` by default.
export const SCREENS_STORAGE_KEY = 'pixelado-screens';

export const screensInitScript = `
(function () {
  var apply = function () {
    var value = null;
    try {
      var param = new URLSearchParams(window.location.search).get('screens');
      if (param === 'single' || param === 'dual') {
        value = param;
        try { window.localStorage.setItem('${SCREENS_STORAGE_KEY}', value); } catch (e) {}
      } else {
        value = window.localStorage.getItem('${SCREENS_STORAGE_KEY}');
      }
    } catch (e) {}
    document.documentElement.dataset.screens = value === 'single' ? 'single' : 'dual';
  };
  apply();
  document.addEventListener('astro:after-swap', apply);
  window.addEventListener('storage', apply);
})();
`.trim();
