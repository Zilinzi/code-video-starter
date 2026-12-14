import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

/**
 * DataChart：柱状图生长 + 数字滚动，全部由 props 参数化。
 *
 * 字体：这里用系统字体栈（含常见中文字体名）。
 * - macOS / Windows 一般自带中文字体，开箱可用。
 * - Linux 若中文变方框，请先安装中文字体，例如：sudo apt install fonts-noto-cjk
 * - 想跨机器像素级一致，可改用 @remotion/google-fonts 加载字体，
 *   或把字体文件放进项目用 @font-face 引入（离线渲染不要依赖网络）。
 */
const FONT_STACK =
  '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", "Source Han Sans SC", sans-serif';

export interface DataPoint {
  label: string;
  value: number;
  color?: string;
}

export interface DataChartProps {
  title: string;
  subtitle?: string;
  unit?: string;
  data: DataPoint[];
}

const DEFAULT_COLORS = ['#7fb3b0', '#5b9bd5', '#2e5b88', '#e0a458', '#c0392b', '#6c8ebf'];

export const DataChart: React.FC<DataChartProps> = ({title, subtitle, unit, data}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const maxValue = Math.max(...data.map((d) => d.value), 1);

  // 标题淡入 + 上移（0~20 帧）
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleY = interpolate(frame, [0, 20], [40, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 图表区几何（1920x1080 画布内）
  const chartLeft = 220;
  const chartRight = 1700;
  const chartTop = 340;
  const chartBottom = 900;
  const chartHeight = chartBottom - chartTop;
  const slotWidth = (chartRight - chartLeft) / Math.max(data.length, 1);
  const barWidth = Math.min(slotWidth * 0.55, 180);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#f7f3ea',
        fontFamily: FONT_STACK,
        color: '#1f2a33',
      }}
    >
      {/* 标题区 */}
      <div
        style={{
          position: 'absolute',
          top: 90,
          left: 0,
          width: '100%',
          textAlign: 'center',
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <div style={{fontSize: 76, fontWeight: 800, letterSpacing: 2}}>{title}</div>
        {subtitle ? (
          <div style={{fontSize: 34, color: '#6b7a86', marginTop: 18}}>{subtitle}</div>
        ) : null}
      </div>

      {/* 基线 */}
      <div
        style={{
          position: 'absolute',
          left: chartLeft - 40,
          top: chartBottom,
          width: chartRight - chartLeft + 80,
          height: 4,
          backgroundColor: '#1f2a33',
          borderRadius: 2,
        }}
      />

      {/* 柱子 */}
      {data.map((point, i) => {
        // 每根柱子错开 12 帧，用 spring 做生长（带一点弹性）
        const delay = 25 + i * 12;
        const grow = spring({
          frame: frame - delay,
          fps,
          config: {damping: 16, stiffness: 90, mass: 0.9},
        });
        const fullHeight = (point.value / maxValue) * chartHeight;
        const height = Math.max(fullHeight * grow, 0);
        const centerX = chartLeft + slotWidth * i + slotWidth / 2;
        const color = point.color ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length];

        // 数字滚动：跟随同一进度从 0 滚到目标值
        const shownValue = Math.round(point.value * Math.min(grow, 1));
        const labelOpacity = interpolate(frame, [delay, delay + 10], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return (
          <React.Fragment key={`${point.label}-${i}`}>
            {/* 柱体 */}
            <div
              style={{
                position: 'absolute',
                left: centerX - barWidth / 2,
                top: chartBottom - height,
                width: barWidth,
                height,
                backgroundColor: color,
                borderRadius: '14px 14px 0 0',
              }}
            />
            {/* 柱顶数字 */}
            <div
              style={{
                position: 'absolute',
                left: centerX - slotWidth / 2,
                top: chartBottom - height - 72,
                width: slotWidth,
                textAlign: 'center',
                fontSize: 44,
                fontWeight: 700,
                opacity: labelOpacity,
              }}
            >
              {shownValue.toLocaleString('zh-CN')}
              {unit ? <span style={{fontSize: 26, color: '#6b7a86'}}> {unit}</span> : null}
            </div>
            {/* 横轴标签 */}
            <div
              style={{
                position: 'absolute',
                left: centerX - slotWidth / 2,
                top: chartBottom + 28,
                width: slotWidth,
                textAlign: 'center',
                fontSize: 38,
                color: '#41505c',
                opacity: labelOpacity,
              }}
            >
              {point.label}
            </div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
