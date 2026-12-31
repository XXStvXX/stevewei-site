(() => {
  'use strict';
  const root = document.documentElement;
  const head = document.querySelector('.site-head');
  const mast = head?.querySelector('.mast');
  const drawer = head?.querySelector('.career-overview-drawer');
  const band = drawer?.querySelector('.subnav-band');
  if (!head || !mast || !drawer || !band) return;
  const links = Array.from(band.querySelectorAll('a[href]'), a => [a, a.getAttribute('tabindex')]);
  const SHOW = 72, HIDE = 24;
  let shown = false;
  const update = () => {
    const y = Math.max(0, window.scrollY || 0);
    const focused = band.contains(document.activeElement);
    const next = focused || (shown ? y > HIDE : y >= SHOW);
    if (next !== shown || !root.dataset.careerOverviewNav) {
      shown = next;
      root.dataset.careerOverviewNav = shown ? 'visible' : 'hidden';
      band.inert = !shown;
      if (shown) band.removeAttribute('aria-hidden');
      else band.setAttribute('aria-hidden', 'true');
      for (const [link, original] of links) {
        if (!shown) link.setAttribute('tabindex', '-1');
        else if (original === null) link.removeAttribute('tabindex');
        else link.setAttribute('tabindex', original);
      }
    }
  };
  // Scroll padding protects focused/anchored content even if the drawer opens
  // during native scroll-to-target. It does not reserve layout height.
  const measure = () => {
    const combined = Math.ceil(head.getBoundingClientRect().height + band.getBoundingClientRect().height);
    if (combined > 0) root.style.setProperty('--career-overview-bars', combined + 'px');
  };
  const refresh = () => { update(); measure(); };
  // Run immediately after header markup, before the main content is parsed.
  refresh();
  window.addEventListener('scroll', update, {passive: true});
  window.addEventListener('resize', refresh, {passive: true});
  window.addEventListener('pageshow', () => { refresh(); requestAnimationFrame(refresh); });
  window.addEventListener('hashchange', () => { refresh(); requestAnimationFrame(refresh); });
  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(measure);
    observer.observe(mast);
    observer.observe(band);
  }
  band.addEventListener('focusin', update);
  band.addEventListener('focusout', () => queueMicrotask(update));
  // If JS is unsupported or fails before activation, CSS leaves original nav in flow.
})();
