import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
const dir = resolve('skills/modelpass-ui');
const read = (file) => readFileSync(file, 'utf8');
test('plugin, metadata and skill agree', () => {
  const name = JSON.parse(read('.claude-plugin/plugin.json')).name;
  assert.equal(name, JSON.parse(read('.claude-plugin/marketplace.json')).plugins[0].name);
  assert(read(join(dir, 'SKILL.md')).includes('name: ' + name));
  assert(read(join(dir, 'agents/openai.yaml')).includes('$' + name));
});
test('all skill references resolve locally, no external resources in the starter', () => {
  for (const [, link] of read(join(dir, 'SKILL.md')).matchAll(/\]\(([^)]+)\)/g))
    assert(existsSync(join(dir, link)), link);
  const html = read(join(dir, 'assets/starter.html'));
  assert.doesNotMatch(html, /fetch\(|src=["']https?:|href=["']https?:/);
  assert(existsSync(join(dir, 'assets/tokens.css')));
});
for (const client of ['codex', 'claude'])
  test(client + ' install, conflict, backup and removal', (t) => {
    const project = mkdtempSync(join(tmpdir(), 'modelpass-ui-'));
    t.after(() => rmSync(project, { recursive: true, force: true }));
    const run = (op) => spawnSync(process.execPath, ['scripts/skill.mjs', op, client, project]);
    const base = join(project, client === 'codex' ? '.agents' : '.claude');
    const dest = join(base, 'skills', 'modelpass-ui');
    assert.equal(run('install').status, 0);
    assert.equal(read(join(dest, 'SKILL.md')), read(join(dir, 'SKILL.md')));
    writeFileSync(join(dest, 'local.txt'), 'keep');
    assert.equal(run('install').status, 1);
    assert.equal(run('remove').status, 0);
    assert(!existsSync(dest));
    const saved = readdirSync(base).find((x) => x.startsWith('modelpass-ui-backup-'));
    assert.equal(read(join(base, saved, 'local.txt')), 'keep');
  });

test('reference editions and evaluations are installable', () => {
  for (const lang of ['en', 'zh-CN'])
    for (const name of [
      'method.md',
      'components.md',
      'page-types.md',
      'motion-perf.md',
      'rejected.md',
      'checklist.md',
      'tokens.css',
    ])
      assert(read(join(dir, 'references', lang, name)).length > 800);
  const evals = join(dir, 'evals');
  let total = 0;
  const cases = readdirSync(evals);
  assert.equal(cases.length, 3);
  for (const c of cases) {
    assert(read(join(evals, c, 'case.yaml')).includes(c));
    assert(read(join(evals, c, 'prompt.md')).length > 50);
    total += readdirSync(join(evals, c, 'graders')).length;
  }
  assert.equal(total, 17);
});
