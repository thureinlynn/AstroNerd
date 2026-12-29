import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getHeaderMode,
  getPageTitle,
  hasHeroBanner,
  isRouteActive,
  normalizeLanguage,
  normalizeRoute,
  searchSiteContent,
} from './siteSearch';

test('normalizeRoute resolves root, valid paths, trailing slashes, and fallback', () => {
  assert.equal(normalizeRoute('/'), '/home');
  assert.equal(normalizeRoute(''), '/home');
  assert.equal(normalizeRoute('/home/'), '/home');
  assert.equal(normalizeRoute('/recycle'), '/recycle');
  assert.equal(normalizeRoute('/PRODUCTS/packx/'), '/products/packx');
  assert.equal(normalizeRoute('/unknown-page'), '/home');
});

test('normalizeLanguage and getPageTitle handle English and Myanmar locales', () => {
  assert.equal(normalizeLanguage(null), 'en');
  assert.equal(normalizeLanguage('en'), 'en');
  assert.equal(normalizeLanguage('my'), 'my');
  assert.equal(normalizeLanguage('mm'), 'my');

  assert.equal(getPageTitle('/services', 'en'), 'AstroNerd - Services');
  assert.equal(getPageTitle('/services', 'my'), 'AstroNerd - ဝန်ဆောင်မှုများ');
  assert.equal(getPageTitle('/newsroom', 'my'), 'AstroNerd - သတင်းများ');
});

test('hasHeroBanner and getHeaderMode reflect page type and scroll state', () => {
  assert.equal(hasHeroBanner('/home'), true);
  assert.equal(hasHeroBanner('/recycle'), true);
  assert.equal(hasHeroBanner('/services'), false);
  assert.equal(hasHeroBanner('/contact'), false);

  assert.equal(getHeaderMode('/home', false), 'hero-dark-bg');
  assert.equal(getHeaderMode('/home', true), 'scrolled-indigo');
  assert.equal(getHeaderMode('/recycle', false), 'hero-light-bg');
  assert.equal(getHeaderMode('/recycle', true), 'scrolled-indigo');
  assert.equal(getHeaderMode('/services', false), 'solid-white');
  assert.equal(getHeaderMode('/services', true), 'solid-white');
});

test('isRouteActive marks parent Products tab active for child product pages', () => {
  assert.equal(isRouteActive('/products/packx', '/products'), true);
  assert.equal(isRouteActive('/products', '/products'), true);
  assert.equal(isRouteActive('/services', '/products'), false);
  assert.equal(isRouteActive('/home', '/home'), true);
});

test('searchSiteContent finds matching pages in both English and Myanmar', () => {
  assert.deepEqual(searchSiteContent('   '), []);

  const packx = searchSiteContent('PackX', 'en');
  assert.ok(packx.some((r) => r.route === '/products/packx'));
  assert.ok(packx.some((r) => r.route === '/products'));

  assert.equal(normalizeRoute('/products/hosthub/'), '/products/hosthub');
  assert.equal(getPageTitle('/products/hosthub', 'en'), 'AstroNerd - HostHub');
  assert.equal(isRouteActive('/products/hosthub', '/products'), true);
  const hosthub = searchSiteContent('HostHub', 'en');
  assert.ok(hosthub.some((r) => r.route === '/products/hosthub'));
  assert.ok(hosthub.some((r) => r.route === '/products'));

  assert.equal(normalizeRoute('/products/burma-insight/'), '/products/burma-insight');
  assert.equal(getPageTitle('/products/burma-insight', 'en'), 'AstroNerd - Burma Insight');
  assert.equal(isRouteActive('/products/burma-insight', '/products'), true);
  const bi = searchSiteContent('Burma Insight', 'en');
  assert.ok(bi.some((r) => r.route === '/products/burma-insight'));
  assert.ok(bi.some((r) => r.route === '/products'));

  const wp = searchSiteContent('WordPress WooCommerce', 'en');
  assert.equal(wp.length, 1);
  assert.equal(wp[0].route, '/newsroom');

  const hdd = searchSiteContent('hard drives 1 TB', 'en');
  assert.equal(hdd.length, 1);
  assert.equal(hdd[0].route, '/recycle');

  const mmWordpress = searchSiteContent('WordPress', 'my');
  assert.ok(mmWordpress.some((r) => r.route === '/newsroom'));

  const mmWebsite = searchSiteContent('ဝက်ဘ်ဆိုက်', 'my');
  assert.ok(mmWebsite.some((r) => r.route === '/home'));
  assert.ok(mmWebsite.some((r) => r.route === '/services'));
});
