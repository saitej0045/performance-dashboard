import { DataPoint } from "./types";

export function generateDataPoint(): DataPoint {
  const now = Date.now();
  return {
    timestamp: now,
    cpuUsage: Math.random() * 100,
    memoryUsage: Math.random() * 100,
    networkTraffic: Math.random() * 100,
  };
}
