// Attacks through the signing files: a private key or certificate password that leaks into git,
// the terminal or a file outside certs/. scripts/signing-guide.sh makes them on the owner's
// laptop; these runs check its file steps here. Run: node --test tests/security/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const root = new URL('../../', import.meta.url);
const run = (...args) => spawnSync('bash', ['scripts/signing-guide.sh', ...args], { cwd: root, encoding: 'utf8', input: '' });
const inGit = spawnSync('git', ['rev-parse', '--is-inside-work-tree'], { cwd: root }).status === 0;

test('self-test: key, .p12 for macOS, profile checks, credentials.json, gitignored paths', () => {
  const r = run('--self-test');
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /self-test: \d+ passed, 0 failed/);
  if (inGit) assert.match(r.stdout, /credentials\.json is gitignored/);
});

test('dry run walks all 20 stages, writes nothing and prints no password', { skip: !inGit && 'needs a git checkout' }, () => {
  const before = execFileSync('git', ['status', '--porcelain', '--untracked-files=all'], { cwd: root, encoding: 'utf8' });
  const hadCerts = existsSync(new URL('certs', root));
  const r = run('--dry-run');
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /Stage 20\/20 · Build and install/);
  assert.doesNotMatch(r.stdout, /\b[0-9a-f]{32}\b/, 'a password-like value was printed');
  assert.equal(existsSync(new URL('certs', root)), hadCerts);
  assert.equal(execFileSync('git', ['status', '--porcelain', '--untracked-files=all'], { cwd: root, encoding: 'utf8' }), before);
});
