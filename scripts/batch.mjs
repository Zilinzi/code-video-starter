#!/usr/bin/env node
/**
 * batch.mjs —— 批量出片
 * 用法：node scripts/batch.mjs   或   npm run render:batch
 *
 * 做什么：读 data/ 目录下所有 .json，逐个调用
 *   npx remotion render src/index.ts DataChart out/<文件名>.mp4 --props=./data/<文件名>.json
 * 一份数据出一支视频。新增数据只要往 data/ 里放新的 JSON，再跑一次即可。
 *
 * 注意：渲染是逐个串行执行的（不并行），避免同时开多个 Chromium 把机器压垮。
 * 前置：先跑过 npm install。
 */
import {readdirSync, mkdirSync, existsSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, 'data');
const outDir = path.join(root, 'out');

if (!existsSync(path.join(root, 'node_modules'))) {
  console.error('未找到 node_modules，请先在项目根目录跑 npm install。');
  process.exit(1);
}

mkdirSync(outDir, {recursive: true});

const files = readdirSync(dataDir)
  .filter((f) => f.endsWith('.json'))
  .sort();

if (files.length === 0) {
  console.error('data/ 目录下没有 .json 数据文件，无事可做。');
  process.exit(1);
}

console.log(`共 ${files.length} 份数据，开始逐个渲染……\n`);

let failed = 0;
for (const file of files) {
  const name = path.basename(file, '.json');
  const propsPath = path.join(dataDir, file);
  const outPath = path.join(outDir, `${name}.mp4`);
  console.log(`→ ${file}  =>  out/${name}.mp4`);

  // 用 npx 调本地安装的 remotion CLI；--props 把这份 JSON 作为组件 props 传入
  const result = spawnSync(
    'npx',
    ['remotion', 'render', 'src/index.ts', 'DataChart', outPath, `--props=${propsPath}`],
    {cwd: root, stdio: 'inherit', shell: process.platform === 'win32'},
  );

  if (result.status !== 0) {
    failed += 1;
    console.error(`✗ ${file} 渲染失败（退出码 ${result.status}），继续下一份。\n`);
  } else {
    console.log(`✓ out/${name}.mp4 完成\n`);
  }
}

if (failed > 0) {
  console.error(`批量完成，但有 ${failed} 份失败，请看上方日志。`);
  process.exit(1);
}
console.log('全部渲染完成，成片在 out/ 目录。');
