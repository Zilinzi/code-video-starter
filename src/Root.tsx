import React from 'react';
import {Composition} from 'remotion';
import {DataChart, type DataChartProps} from './DataChart';

// 默认数据与 data/example.json 保持一致。
// 想换数据出第二支：npx remotion render src/index.ts DataChart out/chart2.mp4 --props=./data/example2.json
const defaultProps: DataChartProps = {
  title: '近五年新能源汽车销量',
  subtitle: '示例数据 · 单位：万辆',
  unit: '万辆',
  data: [
    {label: '2021', value: 352, color: '#7fb3b0'},
    {label: '2022', value: 689, color: '#5b9bd5'},
    {label: '2023', value: 949, color: '#2e5b88'},
    {label: '2024', value: 1287, color: '#e0a458'},
    {label: '2025', value: 1649, color: '#c0392b'},
  ],
};

export const Root: React.FC = () => {
  return (
    <Composition
      id="DataChart"
      component={DataChart}
      durationInFrames={300}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={defaultProps}
    />
  );
};
