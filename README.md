# code-video-starter：一键启动模板包

## 这是什么

一个干净的「用代码做视频」入门模板：改一份 JSON 数据，就能出一支柱状图动画视频。
包含两条路线，任选其一（也可以都试）：

- **Remotion 路线（主线）**：React 组件写视频，`src/DataChart.tsx` 是真实可跑的示例——柱状图生长 + 数字滚动，标题和数据全部参数化。
- **HyperFrames 路线（备选）**：纯 HTML 写视频，见 `hyperframes/`，Apache 2.0 真开源。

另附：示例风格 Skill（`skills/my-video-style/`）、自然语言提示词模板（`prompts/`）、批量出片脚本和环境体检脚本（`scripts/`）。

适合：想验证「代码替代剪辑软件」是否适合自己的数据视频、图表动画、批量模板视频场景。

```bash
git clone https://github.com/Zilinzi/code-video-starter.git
cd code-video-starter
npm install
npm run render   # 出第一支 out/chart.mp4
```

配套视频教程：《用代码取代剪映/AE — Claude Code + Remotion/HyperFrames 零基础完整实战课》（链接发布后补）。

## 3 分钟跑通（Remotion 路线）

### 第 0 步：检查 Node 版本（需要 Node 22+）

```bash
node -v
```

输出应为 `v22.x.x` 或更高。低于 22 请先升级 Node（去 nodejs.org 下载 LTS 版），否则后面会报错。

顺手跑一下模板自带的体检（纯 Node、无依赖，检查 Node 版本、FFmpeg、字体提示）：

```bash
node scripts/doctor.mjs
# 或者
npm run check
```

### 第 1 步：安装 Claude Code（可选，但推荐）

用自然语言让 AI 改这个模板，需要 Claude Code。官方推荐原生安装：

```bash
# macOS / Linux / WSL
curl -fsSL https://claude.ai/install.sh | bash
```

```powershell
# Windows PowerShell
irm https://claude.ai/install.ps1 | iex
```

```bash
# macOS 也可以用 Homebrew
brew install --cask claude-code
```

注意：

- Claude Code 需要付费账号（Pro / Max / Team / Enterprise / Console），免费版不含 Claude Code。
- npm 路线 `npm install -g @anthropic-ai/claude-code` 已降级/弃用，不推荐；如必须用，需 Node 22+，禁止用 sudo。

不用 AI 也能跑通本模板——手动改 `data/example.json` 一样出片。

### 第 2 步：安装依赖

```bash
npm install
```

> 版本锁定说明：`package.json` 里 remotion / @remotion/cli / @remotion/transitions / @remotion/captions / @remotion/google-fonts 五个包统一用 `^4.0.0`。Remotion 的各包必须同版本，升级时请五个一起升，不要只升其中一个。

### 第 3 步：预览

```bash
npm run dev
```

会打开 Remotion Studio，在浏览器里拖动时间轴预览 `DataChart`（1920×1080、30fps、共 300 帧 = 10 秒）。

### 第 4 步：导出成片

```bash
npm run render
```

等价于 `remotion render src/index.ts DataChart out/chart.mp4`，成片输出到 `out/chart.mp4`。

## Remotion 许可提醒（重要，先看再商用）

Remotion 是 source-available，**不是完全开源免费**：

- 个人、非营利、**3 人及以下公司免费**（含商用）。
- **4 人以上公司需 Company License**：Creators $25/月/席位；Automators $0.01/次渲染、$100/月最低；Enterprise $500/月起。
- 人数按**公司总人数**算，不是按实际使用 Remotion 的人数算。

如果你的公司超过 3 人，请先确认许可，或改走下面的 HyperFrames 路线。详见 `LICENSE-NOTES.md`。

## HyperFrames 路线说明

HyperFrames（HeyGen 出品）是 **Apache 2.0 真开源**，本地渲染免费、无次数费。需要 Node 22+、FFmpeg、Chrome。

核心命令：

```bash
npx hyperframes init my-video     # 新建项目
npx hyperframes doctor            # 环境体检
npx hyperframes preview           # 预览
npx hyperframes lint .            # 静态检查
npx hyperframes check             # lint + 运行时 + 布局一站式检查（旧 validate 已并入/弃用）
npx hyperframes render -o output.mp4   # 渲染导出
```

渲染可加参数：`-c file.html` 指定文件、`--quality draft|standard|high`、`--fps 30`。

本模板的 `hyperframes/index.html` 是一个最小可看的示例（柱状图生长 + 中文标题），命令清单见 `hyperframes/README-commands.md`。该示例已实测跑通：`hyperframes lint` 0 error（2 条本地字体 warning，见命令清单说明）→ `hyperframes check` 通过 → `hyperframes render` 成功导出 1920×1080 / 30fps / 10 秒 MP4，中文标题无豆腐框（2026-12-14 在 Colab L4 验证）。

给 Claude Code 装 HyperFrames 插件：

```bash
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
```

两条路线怎么选：会 React、要组件化复用和批量参数化，选 Remotion（注意许可）；想要真开源、纯 HTML/CSS/GSAP 写动画，选 HyperFrames。

## 目录导览

```text
code-video-starter/
├── README.md                  # 本文件
├── LICENSE-NOTES.md           # 许可说明（Remotion / HyperFrames / 本模板）
├── package.json               # 依赖与脚本（dev / render / render:batch / check）
├── src/
│   ├── index.ts               # 入口：registerRoot
│   ├── Root.tsx               # Composition 定义：DataChart 1920x1080 / 30fps / 300 帧
│   └── DataChart.tsx          # 柱状图组件：生长动画 + 数字滚动，props 参数化
├── data/
│   ├── example.json           # 示例数据 1（默认）
│   └── example2.json          # 示例数据 2（作业：换这组数据出第二支）
├── scripts/
│   ├── doctor.mjs             # 环境体检：Node>=22 / FFmpeg / 字体提示
│   └── batch.mjs              # 批量出片：读 data/*.json 逐个渲染
├── hyperframes/
│   ├── index.html             # HyperFrames 最小示例（lint 0 error，已实测渲染）
│   ├── gsap.min.js            # GSAP 本地打包，离线可用
│   └── README-commands.md     # HyperFrames 命令清单
├── skills/
│   └── my-video-style/
│       └── SKILL.md           # 示例风格 Skill（设计 token / 运动语法 / QA gate）
└── prompts/
    └── prompt-template.md     # 自然语言提示词五件套模板（可复制填空）
```

## 如何改数据出第二支

视频的标题、副标题、单位和每根柱子都来自 props，不用改组件代码：

1. 打开 `data/example2.json`，看看结构：`title` / `subtitle` / `unit` / `data` 数组（每项 `label` + `value` + 可选 `color`）。
2. 用这组数据渲染一支：

   ```bash
   npx remotion render src/index.ts DataChart out/chart2.mp4 --props=./data/example2.json
   ```

3. 想出自己的第三支：复制一份 JSON，改标题和数值，再跑同样的命令（换文件名和输出名即可）。
4. 想一次出全部：

   ```bash
   npm run render:batch
   ```

   `scripts/batch.mjs` 会读 `data/` 下所有 `.json`，逐个渲染到 `out/<文件名>.mp4`。

在 Studio 预览时改数据：改 `src/Root.tsx` 里 `defaultProps` 的值，或在 Studio 右侧 props 面板里直接编辑。

## 报错急救

### 中文变方框 / 豆腐块（中文字体缺失）

症状：标题里的中文显示为 □□□。
原因：系统没有中文字体，组件用的是系统字体栈（见 `src/DataChart.tsx` 顶部注释）。
处理：

- macOS / Windows 一般自带中文字体，先确认不是字体栈写错。
- Linux：安装中文字体包，例如 `sudo apt install fonts-noto-cjk`，装完重新渲染。
- 想跨机器一致：用 `@remotion/google-fonts` 加载字体（已在依赖里），或把字体文件放进项目用 `@font-face` 引入——注意离线渲染时不要依赖网络加载。

### Chromium 相关报错（下载失败 / 启动失败）

症状：首次渲染时报浏览器下载或启动错误。
处理：

- Remotion 首次渲染会自动下载 Chromium，保持网络畅通重试一次。
- 公司网络/代理环境：确认代理能访问下载源，或按 Remotion 官方文档指定已有 Chrome/Chromium 路径。
- Linux 缺系统库：按报错信息补装对应的系统依赖包后重试。
- HyperFrames 路线需要本机装有 Chrome，先跑 `npx hyperframes doctor` 看它报什么。

### 黑帧 / 画面全黑

症状：导出的 mp4 是黑的，或某一段全黑。
处理：

- 先在 `npm run dev` 的 Studio 里拖时间轴确认画面本身正常——Studio 正常但导出黑，多半是编码/环境问题；Studio 里就黑，是组件逻辑问题。
- 检查动画时间：柱子生长用了 `spring` + 延迟，如果把 `durationInFrames` 改得太短，动画可能还没开始就结束了。
- 检查数据：`data` 数组为空、或 `value` 全是 0，画面就只剩标题和坐标轴，看起来像「黑/空」。
- HyperFrames 示例黑屏：GSAP 已随模板本地打包（`hyperframes/gsap.min.js`），先跑 `npx hyperframes check` 看运行时报错；中文变方框则是系统缺中文字体，Linux 装 `fonts-noto-cjk`。

### 其他

- `node -v` 低于 22：先升级 Node，再删掉 `node_modules` 重跑 `npm install`。
- 版本冲突类报错：确认五个 remotion 相关包版本一致（见上文锁定说明）。
- 先跑 `npm run check`，它会把 Node / FFmpeg / 字体问题一次列出来。
