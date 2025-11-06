'use client';

import { 
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { DataPoint } from '@/lib/types';

interface LineChartProps {
  data: DataPoint[];
  height?: number | `${number}%`;
  dataKey: keyof Omit<DataPoint, 'timestamp'>;
  strokeColor?: string;
  compact?: boolean;
}

export function LineChart({ 
  data, 
  height = 300, 
  dataKey, 
  strokeColor = "#2563eb" 
  , compact = false
}: LineChartProps) {
  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString();
  };

  const formatValue = (value: number) => {
    return `${value.toFixed(2)}%`;
  };

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsLineChart
        data={data}
        margin={{ top: compact ? 0 : 10, right: 10, left: 0, bottom: 0 }}
      >
        {!compact && (
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
        )}

        {!compact && (
          <XAxis
            dataKey="timestamp"
            tickFormatter={formatTimestamp}
            stroke="#6b7280"
            fontSize={12}
          />
        )}

        {!compact && (
          <YAxis
            tickFormatter={formatValue}
            stroke="#6b7280"
            fontSize={12}
          />
        )}

        {!compact && (
          <Tooltip
            labelFormatter={formatTimestamp}
            formatter={(value: number) => [formatValue(value), dataKey]}
            contentStyle={{
              backgroundColor: '#1f2937',
              border: 'none',
              borderRadius: '6px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            }}
            labelStyle={{ color: '#9ca3af' }}
            itemStyle={{ color: '#e5e7eb' }}
          />
        )}

        <Line
          type="monotone"
          dataKey={dataKey}
          stroke={strokeColor}
          strokeWidth={compact ? 2 : 2}
          dot={false}
          activeDot={compact ? false : { r: 4 }}
          isAnimationActive={false}
        />
      </RechartsLineChart>
    </ResponsiveContainer>
  );
}