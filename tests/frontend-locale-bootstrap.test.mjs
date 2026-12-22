import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const source = fs.readFileSync(path.join(here, '..', 'frontend', 'locale-bootstrap.js'), 'utf8');

async function runBootstrap({ url = 'https://geo.sayori.org/', cookies = {}, stored = {}, browser = 'en-US', detected = 'en', fail = false, late = false, stalled = false } = {}) {
  const cookieJar = new Map(Object.entries(cookies));
  const values = new Map(Object.entries(stored));
  let replaced = '';
  let reloads = 0;
  let fetches = 0;
  const written = [];
  const document = { readyState: 'loading', documentElement: { dataset: {}, lang: '' }, write: html => written.push(html) };
  let deadline = 0;
  let hasSignal = false;
  Object.defineProperty(document, 'cookie', {
    get: () => [...cookieJar].map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join('; '),
    set: value => {
      const [pair, ...attributes] = String(value).split(';');
      const [key, ...parts] = pair.split('=');
      if (attributes.some(attribute => /max-age=0/i.test(attribute))) cookieJar.delete(key);
      else cookieJar.set(key, decodeURIComponent(parts.join('=')));
    },
  });
  const location = {
    href: url,
    reload: () => { reloads += 1; },
  };
  const context = {
    URL,
    AbortSignal: { timeout(ms) {
      deadline = ms;
      const controller = new AbortController();
      queueMicrotask(() => controller.abort());
      return controller.signal;
    } },
    document,
    location,
    history: { replaceState: (_state, _title, next) => { replaced = next; } },
    navigator: { language: browser, languages: [browser] },
    localStorage: {
      getItem: key => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, String(value)),
    },
    fetch: async (_url, options) => {
      fetches += 1;
      hasSignal = Boolean(options.signal);
      if (stalled) return new Promise((_resolve, reject) => options.signal.addEventListener('abort', () => reject(new Error('timeout'))));
      if (fail) throw new Error('offline');
      if (late) context.GeoScoreI18n = {};
      return { ok: true, json: async () => ({ locale: detected }) };
    },
  };
  context.window = context;
  context.globalThis = context;
  vm.runInNewContext(source, context, { filename: 'locale-bootstrap.js' });
  await context.SAYORI_LOCALE_READY;
  return { context, cookieJar, values, replaced, reloads, fetches, deadline, hasSignal, written };
}

test('only pages that show Traditional Chinese load the converter script', async () => {
  const converter = ['<script src="/opencc-cn2t.js"></script>'];
  assert.deepEqual((await runBootstrap({ cookies: { sayori_locale: 'zh-Hant' } })).written, converter);
  assert.deepEqual((await runBootstrap({ browser: 'zh-TW', fail: true })).written, converter);
  assert.deepEqual((await runBootstrap({ cookies: { sayori_locale: 'en' }, stored: { 'geoscore:report-language': 'zh-Hant' } })).written, converter);

  assert.deepEqual((await runBootstrap({ cookies: { sayori_locale: 'en' } })).written, []);
  assert.deepEqual((await runBootstrap({ cookies: { sayori_locale: 'zh-Hans' } })).written, []);
  assert.deepEqual((await runBootstrap({ browser: 'zh-CN', fail: true })).written, []);
  // A locale detected after parsing started is left to i18n.js, never document.write.
  assert.deepEqual((await runBootstrap({ browser: 'en-US', detected: 'zh-Hant' })).written, []);
});

test('URL locale overrides the shared cookie and is persisted manually', async () => {
  const result = await runBootstrap({ url: 'https://geo.sayori.org/?lang=zh-hant&x=1', cookies: { sayori_locale: 'en' } });
  assert.equal(result.context.SAYORI_INITIAL_LOCALE, 'zh-Hant');
  assert.equal(result.cookieJar.get('sayori_locale'), 'zh-Hant');
  assert.equal(result.replaced, '/?x=1');
  assert.equal(result.fetches, 0);
});

test('legacy GeoScore storage migrates to the shared manual cookie', async () => {
  const result = await runBootstrap({ stored: { 'geoscore:ui-language': 'zh' } });
  assert.equal(result.context.SAYORI_INITIAL_LOCALE, 'zh-Hans');
  assert.equal(result.cookieJar.get('sayori_locale'), 'zh-Hans');
  assert.equal(result.values.get('sayori:ui-language'), 'zh-Hans');
  assert.equal(result.fetches, 0);
});

test('IP locale is stored only in the automatic session cookie', async () => {
  const result = await runBootstrap({ detected: 'zh-Hant' });
  assert.equal(result.context.SAYORI_INITIAL_LOCALE, 'zh-Hant');
  assert.equal(result.cookieJar.get('sayori_locale_auto'), 'zh-Hant');
  assert.equal(result.cookieJar.has('sayori_locale'), false);
  assert.equal(result.context.document.documentElement.dataset.localePending, undefined);
});

test('failed locale API falls back to the exact browser locale', async () => {
  const result = await runBootstrap({ fail: true, browser: 'zh-TW' });
  assert.equal(result.context.SAYORI_INITIAL_LOCALE, 'zh-Hant');
  assert.equal(result.cookieJar.has('sayori_locale_auto'), false);
  assert.equal(result.reloads, 0);
});

test('stalled detection has a deadline and does not hide the initial content', async () => {
  const result = await runBootstrap({ stalled: true, browser: 'zh-TW' });
  assert.ok(result.hasSignal && result.deadline > 0 && result.deadline <= 2000);
  assert.equal(result.context.SAYORI_INITIAL_LOCALE, 'zh-Hant');
  assert.equal(result.context.document.documentElement.dataset.localePending, undefined);
});

test('late detection does not reload an active form or change its current language', async () => {
  const result = await runBootstrap({ late: true, detected: 'zh-Hant', browser: 'en-US' });
  assert.equal(result.reloads, 0);
  assert.equal(result.context.SAYORI_INITIAL_LOCALE, 'en');
  assert.equal(result.cookieJar.get('sayori_locale_auto'), 'zh-Hant');
});

test('non-English pages hold their text until i18n.js translates it, with a time limit', () => {
  const run = (browser) => {
    const timers = [];
    const document = { readyState: 'loading', cookie: '', documentElement: { dataset: {}, lang: '' }, write() {} };
    vm.runInNewContext(source, {
      URL, AbortSignal, document, location: { href: 'https://geo.sayori.org/' }, history: { replaceState() {} },
      navigator: { language: browser, languages: [browser] }, localStorage: { getItem: () => null, setItem() {} },
      fetch: () => new Promise(() => {}), setTimeout: (callback, ms) => { timers.push({ callback, ms }); },
    });
    return { state: document.documentElement.dataset, timers };
  };
  assert.equal('i18nWait' in run('en-US').state, false);
  const held = run('zh-CN');
  assert.equal('i18nWait' in held.state, true);
  assert.ok(held.timers[0].ms <= 2500);
  held.timers[0].callback();
  assert.equal('i18nWait' in held.state, false);
});
