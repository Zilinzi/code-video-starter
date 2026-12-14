# HyperFrames 命令清单

HyperFrames（HeyGen）是 Apache 2.0 真开源，本地渲染免费、无次数费。
前置条件：Node 22+、FFmpeg、Chrome。

## 核心命令

```bash
# 新建项目
npx hyperframes init my-video

# 环境体检（先跑这个，缺什么它会告诉你）
npx hyperframes doctor

# 预览
npx hyperframes preview

# 静态检查
npx hyperframes lint .

# 一站式检查：lint + 运行时 + 布局（旧 validate 已并入/弃用，不要再用）
npx hyperframes check

# 渲染导出
npx hyperframes render -o output.mp4
```

## 渲染常用参数

```bash
# 指定要渲染的 HTML 文件
npx hyperframes render -c index.html -o output.mp4

# 画质：draft（快，预览用）| standard | high（成片）
npx hyperframes render -o output.mp4 --quality high

# 帧率
npx hyperframes render -o output.mp4 --fps 30
```

## 渲染本模板的示例

在本目录（`hyperframes/`）下：

```bash
npx hyperframes doctor
npx hyperframes lint .
npx hyperframes check
npx hyperframes render -c index.html -o ../out/hyperframes-chart.mp4 --fps 30
```

注意：GSAP 已随模板本地打包（本目录 `gsap.min.js`），离线渲染不依赖网络。
中文字体走系统字体（`@font-face local("Noto Sans CJK SC")`）：macOS / Windows
一般自带中文字体；Linux 请先装 `fonts-noto-cjk`，否则中文会变方框。
`hyperframes lint` 对本地字体会报 2 条 `font_face_local_only` warning——这是
有意取舍（不把几十 MB 的 CJK 字体塞进模板包），不是错误，0 error 即可渲染。

## 给 Claude Code 装插件

```bash
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
```

## 写 composition 的三条铁律

1. 时间用属性定：`data-start` / `data-duration` / `data-track-index`。
2. 动画必须 seekable：用 GSAP / CSS / Lottie / Three.js 的时间轴，不要用
   `setTimeout` 或自己跑的 `requestAnimationFrame` 播放。
3. 确定性：禁止 `Date.now()`、`Math.random()` 和网络请求——同一帧每次
   seek 必须得到同一画面，否则渲染结果不可复现。
