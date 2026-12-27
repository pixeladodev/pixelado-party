// One small engine for the page's rotating pieces: the hero's console, the "how it works" scene and the features.
// Markup: [data-rotator] with data-count and, to run by itself, data-every (ms). Inside: [data-go="N"] picks,
// [data-step="-1|1"] moves, [data-toggle] pauses, [data-index="N"] is shown (.is-on) for the slide N. The current slide is
// data-slide on the root. It runs only on screen, never with reduced motion, and stops for good once someone picks.
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll<HTMLElement>('[data-rotator]').forEach((root) => {
  const count = Number(root.dataset.count);
  const every = Number(root.dataset.every ?? 0);
  const picks = [...root.querySelectorAll<HTMLElement>('[data-go]')];
  const toggle = root.querySelector<HTMLButtonElement>('[data-toggle]');
  let index = 0;
  let paused = !every || calm.matches;
  let seen = false;
  let hover = false;
  let timer = 0;

  const show = (next: number) => {
    index = (next + count) % count;
    root.dataset.slide = String(index);
    root.querySelectorAll<HTMLElement>('[data-index]').forEach((element) => {
      const on = Number(element.dataset.index) === index;
      element.classList.toggle('is-on', on);
      if (element.matches('[role="tabpanel"]')) element.toggleAttribute('inert', !on);
    });
    picks.forEach((pick) => {
      const on = Number(pick.dataset.go) === index;
      pick.classList.toggle('is-on', on);
      if (pick.getAttribute('role') === 'tab') {
        pick.setAttribute('aria-selected', String(on));
        pick.tabIndex = on ? 0 : -1;
        if (on && pick.parentElement) {
          const bar = pick.parentElement;
          bar.scrollTo({ left: pick.offsetLeft - (bar.clientWidth - pick.clientWidth) / 2, behavior: calm.matches ? 'auto' : 'smooth' });
        }
      } else if (on) pick.setAttribute('aria-current', 'step');
      else pick.removeAttribute('aria-current');
    });
  };
  const run = () => {
    window.clearTimeout(timer);
    const going = !paused && seen && !hover;
    root.toggleAttribute('data-running', going);
    root.toggleAttribute('data-paused', paused);
    if (toggle) toggle.setAttribute('aria-label', (paused ? toggle.dataset.play : toggle.dataset.pause) ?? '');
    if (going) timer = window.setTimeout(() => { show(index + 1); run(); }, every);
  };
  const choose = (next: number) => { paused = true; show(next); run(); };

  root.addEventListener('click', (event) => {
    const target = event.target as Element;
    const pick = target.closest<HTMLElement>('[data-go]');
    if (pick) return choose(Number(pick.dataset.go));
    const step = target.closest<HTMLElement>('[data-step]');
    if (step) return choose(index + Number(step.dataset.step));
    if (toggle && target.closest('[data-toggle]')) { paused = !paused; run(); }
  });
  root.addEventListener('keydown', (event) => {
    if ((event.target as Element).getAttribute('role') !== 'tab') return;
    const moves: Record<string, number> = { ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: count - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    choose(moves[event.key]);
    picks[index]?.focus({ preventScroll: true });
  });
  // a swipe on the picture
  const stage = root.querySelector<HTMLElement>('[data-swipe]');
  let from: { x: number; y: number } | null = null;
  stage?.addEventListener('pointerdown', (event) => { from = { x: event.clientX, y: event.clientY }; });
  stage?.addEventListener('pointerup', (event) => {
    if (!from) return;
    const dx = event.clientX - from.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(event.clientY - from.y)) choose(index + (dx < 0 ? 1 : -1));
    from = null;
  });
  stage?.addEventListener('pointercancel', () => { from = null; });
  if (every) {
    root.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') { hover = true; run(); } });
    root.addEventListener('pointerleave', () => { hover = false; run(); });
    new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; run(); }, { threshold: 0.35 }).observe(root);
  }
  show(0);
  run();
});
