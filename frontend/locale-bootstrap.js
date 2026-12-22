(function (global) {
  'use strict';

  const MANUAL_COOKIE = 'sayori_locale';
  const AUTO_COOKIE = 'sayori_locale_auto';
  const SHARED_STORAGE = 'sayori:ui-language';
  const LEGACY_STORAGE = 'geoscore:ui-language';
  const REPORT_STORAGE = 'geoscore:report-language';
  const CONVERTER_URL = (() => {
    // Beside this script, so pages opened from disk find it too.
    try {
      const script = global.document.currentScript;
      return new URL('opencc-cn2t.js', new URL(script.getAttribute('src'), global.document.baseURI)).href;
    } catch { return '/opencc-cn2t.js'; }
  })();

  function locale(value) {
    const input = String(value || '').toLowerCase();
    if (['zh-hant', 'zh-tw', 'zh-hk', 'tw'].includes(input)) return 'zh-Hant';
    if (['zh-hans', 'zh-cn', 'zh', 'cn'].includes(input)) return 'zh-Hans';
    return 'en';
  }

  function cookie(name) {
    const item = global.document.cookie.split(';').map(part => part.trim().split('='))
      .find(([key]) => key === name);
    if (!item) return '';
    try { return decodeURIComponent(item.slice(1).join('=')); } catch { return item.slice(1).join('='); }
  }

  function readStorage(key) {
    try { return global.localStorage?.getItem(key) || ''; } catch { return ''; }
  }

  function saveManual(value) {
    try {
      global.localStorage?.setItem(SHARED_STORAGE, value);
      global.localStorage?.setItem(LEGACY_STORAGE, value);
    } catch { /* storage may be unavailable */ }
    global.document.cookie = `${MANUAL_COOKIE}=${encodeURIComponent(value)}; Domain=.sayori.org; Path=/; Max-Age=31536000; SameSite=Lax; Secure`;
    global.document.cookie = `${AUTO_COOKIE}=; Domain=.sayori.org; Path=/; Max-Age=0; SameSite=Lax; Secure`;
  }

  function saveAutomatic(value) {
    global.document.cookie = `${AUTO_COOKIE}=${encodeURIComponent(value)}; Domain=.sayori.org; Path=/; SameSite=Lax; Secure`;
  }

  // The page ships in English. For other languages the home page keeps its text hidden
  // until i18n.js has translated it, so visitors never see it swap. Never for long.
  function holdText(selected) {
    const { dataset } = global.document.documentElement;
    if (selected === 'en' || global.GeoScoreI18n) { delete dataset.i18nWait; return; }
    dataset.i18nWait = '';
    global.setTimeout?.(() => { delete dataset.i18nWait; }, 2500);
  }

  function finish(value) {
    const selected = locale(value);
    global.SAYORI_INITIAL_LOCALE = selected;
    global.document.documentElement.lang = selected === 'zh-Hans' ? 'zh-CN' : selected === 'zh-Hant' ? 'zh-Hant' : 'en';
    delete global.document.documentElement.dataset.localePending;
    holdText(selected);
    return selected;
  }

  // The Simplified-to-Traditional converter is over 1 MB, so only pages that will
  // show Traditional Chinese fetch it. It stays parser-blocking for them because
  // i18n.js builds its Traditional catalog while it loads; i18n.js fetches it
  // itself when the locale is only known later.
  function loadConverter(selected) {
    const doc = global.document;
    if (selected !== 'zh-Hant' && locale(readStorage(REPORT_STORAGE)) !== 'zh-Hant') return;
    if (global.OpenCC || doc.readyState !== 'loading' || typeof doc.write !== 'function') return;
    doc.write(`<script src="${CONVERTER_URL}"><\/script>`);
  }

  let query = '';
  try {
    const url = new URL(global.location.href);
    const raw = url.searchParams.get('lang');
    if (raw && ['zh', 'zh-hans', 'zh-hant', 'en'].includes(raw.toLowerCase())) {
      query = locale(raw);
      saveManual(query);
      url.searchParams.delete('lang');
      global.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    }
  } catch { /* use the remaining locale sources */ }

  const manual = cookie(MANUAL_COOKIE);
  const legacy = readStorage(SHARED_STORAGE) || readStorage(LEGACY_STORAGE);
  if (!manual && legacy) saveManual(locale(legacy));
  const immediate = query || manual || legacy || cookie(AUTO_COOKIE);
  if (immediate) {
    loadConverter(finish(immediate));
    global.SAYORI_LOCALE_READY = Promise.resolve(global.SAYORI_INITIAL_LOCALE);
    return;
  }

  const browserLocale = finish(global.navigator.languages?.[0] || global.navigator.language || 'en');
  loadConverter(browserLocale);
  global.SAYORI_LOCALE_READY = global.fetch('https://sayori.org/api/locale', { credentials: 'include', signal: AbortSignal.timeout(2000) })
    .then(response => response.ok ? response.json() : Promise.reject(new Error('locale unavailable')))
    .then(data => {
      const selected = locale(data.locale);
      saveAutomatic(selected);
      // Keep an active form intact; use late detection on the next page visit.
      if (global.GeoScoreI18n || global.document.readyState !== 'loading') return global.SAYORI_INITIAL_LOCALE;
      return finish(selected);
    })
    .catch(() => browserLocale);
})(typeof window !== 'undefined' ? window : globalThis);
