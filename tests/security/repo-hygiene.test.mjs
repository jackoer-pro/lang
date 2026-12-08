// Attacks through the repo: committed credentials or raw chip IDs, unpinned CI actions,
// loose dependency versions. Run: node --test tests/security/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const root = new URL('../../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const tracked = execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean);

const SECRET_FILES = [
  /(^|\/)\.env(\.(?!example$)[^/]*)?$/, // .env and .env.local, but not .env.example
  /(^|\/)credentials\.json$/,
  /\.(p12|p8|cer|mobileprovision|keystore|jks)$/,
  /(^|\/)(certs|secrets|packing)\//,
];

test('no credentials, signing files or packing exports are tracked', () => {
  const bad = tracked.filter((f) => SECRET_FILES.some((re) => re.test(f)));
  assert.deepEqual(bad, []);
});

test('.gitignore keeps secrets and raw chip IDs out', () => {
  const ignore = read('.gitignore');
  for (const line of ['.env', 'credentials.json', 'certs/', '*.p12', '*.mobileprovision', 'packing/']) {
    assert.ok(ignore.split('\n').includes(line), `.gitignore needs ${line}`);
  }
});

test('every GitHub Action is pinned to a full commit SHA', () => {
  const dir = new URL('.github/workflows/', root);
  for (const file of readdirSync(dir)) {
    for (const [, ref] of read(`.github/workflows/${file}`).matchAll(/uses:\s*[^@\s]+@(\S+)/g)) {
      assert.match(ref, /^[0-9a-f]{40}$/, `${file}: pin ${ref} to a commit SHA`);
    }
  }
});

test('Dependabot waits 7 days before proposing a new version', () => {
  const entries = read('.github/dependabot.yml').split('package-ecosystem:').slice(1);
  assert.ok(entries.length > 0);
  for (const entry of entries) assert.match(entry, /cooldown:\s*\n\s*default-days: 7/);
});

test('Claude is denied reading secret files', () => {
  const deny = JSON.parse(read('.claude/settings.json')).permissions.deny;
  for (const rule of ['Read(./.env)', 'Read(./.env.*)', 'Read(./credentials.json)']) assert.ok(deny.includes(rule), rule);
});

test('the pre-commit secret scan is in the repo and executable', () => {
  // Git's recorded mode, which every checkout gets; Windows has no executable bit on disk.
  const mode = execFileSync('git', ['ls-files', '-s', '.githooks/pre-commit'], { cwd: root, encoding: 'utf8' }).split(' ')[0];
  assert.equal(mode, '100755', 'git update-index --chmod=+x .githooks/pre-commit');
  assert.match(read('.githooks/pre-commit'), /gitleaks git --pre-commit --staged/);
});

test('once the app exists: exact versions, a lockfile and Dependabot for npm', { skip: !existsSync(new URL('package.json', root)) }, () => {
  const pkg = JSON.parse(read('package.json'));
  for (const deps of [pkg.dependencies ?? {}, pkg.devDependencies ?? {}]) {
    for (const [name, version] of Object.entries(deps)) {
      assert.match(version, /^\d+\.\d+\.\d+(-[\w.]+)?$/, `${name}@${version} must be exact (TECH_STACK rules)`);
    }
  }
  assert.ok(tracked.includes('package-lock.json'), 'commit package-lock.json');
  assert.match(read('.github/dependabot.yml'), /package-ecosystem: npm/);
});
