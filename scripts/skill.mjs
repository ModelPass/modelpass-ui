import { homedir } from 'node:os';
import { cpSync, existsSync, lstatSync, mkdirSync, renameSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

const [operation, client, project, ...extra] = process.argv.slice(2);
if (
  !['install', 'remove', 'status'].includes(operation) ||
  !['codex', 'claude'].includes(client) ||
  extra.length ||
  (project && (!existsSync(project) || !lstatSync(project).isDirectory()))
) {
  console.error('node scripts/skill.mjs install|remove|status codex|claude [existing-project-folder]');
  process.exit(2);
}
const base = resolve(project || homedir(), client === 'codex' ? '.agents' : '.claude');
const parent = join(base, 'skills');
const dest = join(parent, 'modelpass-ui');
const source = fileURLToPath(new URL('../skills/modelpass-ui', import.meta.url));
for (const path of [base, parent, dest]) {
  const st = lstatSync(path, { throwIfNoEntry: false });
  if (st && (!st.isDirectory() || st.isSymbolicLink())) throw Error('Unexpected link or file: ' + path);
}
if (operation === 'status') console.log(existsSync(join(dest, 'SKILL.md')) ? '已安装' : '未安装', dest);
if (operation === 'install') {
  if (existsSync(dest)) {
    console.error('已有同名目录，已保留原文件。');
    process.exit(1);
  }
  mkdirSync(parent, { recursive: true });
  const staged = join(base, 'modelpass-ui-stage-' + randomUUID());
  cpSync(source, staged, { recursive: true, errorOnExist: true, force: false });
  renameSync(staged, dest);
  console.log('已安装', dest);
}
if (operation === 'remove') {
  if (!existsSync(join(dest, 'SKILL.md'))) {
    console.error('此位置没有安装 Skill。');
    process.exit(1);
  }
  const saved = join(base, 'modelpass-ui-backup-' + randomUUID());
  renameSync(dest, saved);
  console.log('已移出 skills，备份保留在', saved);
}
