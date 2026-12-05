// Attacks on the pre-order site: injected script, framing, swapped content from other hosts.
// Run: node --test tests/security/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildHeaders, inlineHashes } from '../../scripts/site-csp.mjs';

const root = new URL('../../', import.meta.url);
const html = readFileSync(new URL('site/index.html', root), 'utf8');
const headers = readFileSync(new URL('site/_headers', root), 'utf8');
const csp = headers.match(/Content-Security-Policy: (.*)/)?.[1] ?? '';
const directive = (name) => csp.split(';').map((d) => d.trim()).find((d) => d.startsWith(name + ' ')) ?? '';

// Hosts the page may load from or link to. A new host needs a line here and in the threat model.
const ALLOWED_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'docs.google.com', 'forms.gle', 'zalo.me'];

test('_headers is up to date with the inline script and style', () => {
  assert.equal(headers, buildHeaders(html), 'run: node scripts/site-csp.mjs');
});

test('the policy blocks injected script', () => {
  assert.match(csp, /default-src 'none'/);
  const scriptSrc = directive('script-src');
  assert.ok(scriptSrc, 'script-src is set');
  assert.doesNotMatch(scriptSrc, /'unsafe-inline'|'unsafe-eval'|\*|https?:|data:/);
  for (const h of inlineHashes(html).scripts) assert.ok(scriptSrc.includes(h), 'each inline script is allowed by hash only');
});

test('the page cannot be framed, post forms, or call out', () => {
  assert.match(csp, /frame-ancestors 'none'/);
  assert.match(csp, /form-action 'none'/);
  assert.match(csp, /connect-src 'none'/);
  assert.match(headers, /X-Frame-Options: DENY/);
  assert.match(headers, /X-Content-Type-Options: nosniff/);
});

test('no inline event handlers or javascript: links (they would bypass the hashes)', () => {
  assert.doesNotMatch(html, /\son[a-z]+\s*=\s*["']/i);
  assert.doesNotMatch(html, /href\s*=\s*["']\s*javascript:/i);
});

test('no script is loaded from a file or another host', () => {
  assert.doesNotMatch(html, /<script[^>]*\ssrc=/i);
});

test('every outside URL is on the allowlist', () => {
  const hosts = [...html.matchAll(/https?:\/\/([^/"'\s)]+)/g)].map((m) => m[1].toLowerCase());
  for (const host of hosts) assert.ok(ALLOWED_HOSTS.includes(host), `unexpected host: ${host}`);
});
