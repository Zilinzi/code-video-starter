#!/usr/bin/env node
/**
 * doctor.mjs —— 环境体检（纯 Node，无第三方依赖）
 * 用法：node scripts/doctor.mjs   或   npm run check
 * 检查：Node 版本 >= 22、FFmpeg 是否存在、中文字体提示。
 */
import {execFileSync} from 'node:child_process';

let problems = 0;
const ok = (msg) => console.log(`  [OK]   ${msg}`);
const warn = (msg) => console.log(`  [提示] ${msg}`);
const fail = (msg) => {
  problems += 1;
  console.log(`  [问题] ${msg}`);
};

console.log('code-video-starter 环境体检\n');

// 1. Node 版本 >= 22（Remotion / HyperFrames / Claude Code 均要求）
const nodeMajor = Number(process.versions.node.split('.')[0]);
if (nodeMajor >= 22) {
  ok(`Node 版本 ${process.version}（>= 22）`);
} else {
  fail(`Node 版本 ${process.version} 过低，需要 Node 22+，请去 nodejs.org 升级 LTS 版`);
}

// 2. FFmpeg 是否存在（HyperFrames 渲染必需；Remotion 自带编码，但装了更稳）
try {
  const out = execFileSync('ffmpeg', ['-version'], {encoding: 'utf8'});
  const firstLine = out.split('\n')[0];
  ok(`FFmpeg 已安装：${firstLine}`);
} catch {
  warn('未检测到 FFmpeg。HyperFrames 路线需要它；Remotion 路线可先不管。');
  warn('安装参考：macOS `brew install ffmpeg`，Ubuntu/Debian `sudo apt install ffmpeg`，Windows 去 ffmpeg.org 下载。');
}

// 3. 中文字体提示（无法跨平台可靠探测，只给指引）
if (process.platform === 'linux') {
  warn('Linux 请确认已装中文字体，否则中文会变方框：sudo apt install fonts-noto-cjk');
} else if (process.platform === 'darwin') {
  ok('macOS 一般自带中文字体（PingFang SC），无需额外安装');
} else if (process.platform === 'win32') {
  ok('Windows 一般自带中文字体（Microsoft YaHei），无需额外安装');
} else {
  warn(`当前平台 ${process.platform}，请自行确认有中文字体可用`);
}

console.log('');
if (problems > 0) {
  console.log(`体检完成：发现 ${problems} 个必须先解决的问题（见上方 [问题]）。`);
  process.exit(1);
} else {
  console.log('体检完成：可以继续 npm install，然后 npm run dev 预览。');
}
