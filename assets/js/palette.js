/* Keep the alternative palette in the URL so previews remain independent. */
(() => {
  'use strict';
  const script = document.currentScript;
  if (!script) return;
  const currentUrl = new URL(window.location.href);
  const siteRoot = new URL('../../', new URL(script.src, currentUrl));
  const requested = currentUrl.searchParams.get('palette');
  const blue = requested === 'blue' ||
    (requested !== 'green' && currentUrl.pathname.endsWith('/preview-style2.html'));
  document.documentElement.dataset.palette = blue ? 'blue' : 'green';

  const stylesheet = document.querySelector('link[rel="stylesheet"]');
  if (stylesheet) {
    const href = new URL('assets/css/' + (blue ? 'style2.css' : 'style.css'), siteRoot);
    const version = new URL(script.src, currentUrl).searchParams.get('v');
    if (version) href.searchParams.set('v', version);
    if (stylesheet.href !== href.href) stylesheet.href = href.href;
  }
  const favicon = document.querySelector('link[rel="icon"]');
  if (favicon) {
    const filename = blue ? 'favicon-blue.svg' : 'favicon.svg';
    favicon.href = new URL('assets/images/' + filename + '?v=palette-2', siteRoot).href;
  }
  if (!blue) return;

  const preservePalette = anchor => {
    const href = anchor.getAttribute('href');
    if (!href || href.startsWith('#')) return;
    let url;
    try { url = new URL(href, currentUrl); } catch (_) { return; }
    const sameSite = url.origin === siteRoot.origin && url.pathname.startsWith(siteRoot.pathname);
    const htmlPage = url.pathname.endsWith('/') || /\.html$/i.test(url.pathname);
    if (!sameSite || !htmlPage || url.searchParams.get('palette') === 'green') return;
    url.searchParams.set('palette', 'blue');
    anchor.href = url.href;
  };
  const preserveEventLink = event => {
    const anchor = event.target?.closest?.('a[href]');
    if (anchor) preservePalette(anchor);
  };
  // These also cover dynamically generated links and opening links in new tabs.
  ['pointerdown', 'focusin', 'click', 'auxclick', 'contextmenu'].forEach(type => {
    document.addEventListener(type, preserveEventLink, true);
  });

  const initialisePreview = () => {
    document.querySelectorAll('a[href]').forEach(preservePalette);
    document.title += ' | Blue palette preview';
    const themeColour = document.querySelector('meta[name="theme-color"]');
    if (themeColour) themeColour.content = '#fbfaf7';
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.append(robots);
    }
    robots.content = 'noindex, nofollow';
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialisePreview, { once: true });
  } else initialisePreview();
})();
