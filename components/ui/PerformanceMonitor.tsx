'use client';

import { useDataStream } from '@/hooks/useDataStream';
import { Card, CardContent, CardHeader, CardTitle } from './card';
import { LineChart } from '../charts/LineChart';

export function PerformanceMonitor() {
  const { data, isLoading, error } = useDataStream(1000); // 1 second interval

  if (error) {
    return (
      <div className="p-4 text-red-500">Error loading performance data: {error.message}</div>
    );
  }

  if (isLoading) {
    return <div className="p-4">Loading performance data...</div>;
  }

  const latest = data && data.length ? data[data.length - 1] : null;

  const metrics = [
    { key: 'cpuUsage', title: 'CPU', color: '#2563eb', unit: '%' },
    { key: 'memoryUsage', title: 'Memory', color: '#16a34a', unit: '%' },
    { key: 'networkTraffic', title: 'Network', color: '#9333ea', unit: 'kb/s' },
  ] as const;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {metrics.map((m) => {
        const current = latest ? (latest as any)[m.key] : undefined;

        return (
          <Card key={m.key} className="flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{m.title}</CardTitle>
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ background: m.color }}
                  aria-hidden
                />
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="flex items-end justify-between">
                <div className="text-2xl font-semibold">
                  {current !== undefined ? `${Number(current).toFixed(1)}${m.unit}` : '—'}
                </div>
              </div>

              <div className="mt-3 h-14">
                <LineChart data={data} dataKey={m.key as any} strokeColor={m.color} compact height={60} />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}