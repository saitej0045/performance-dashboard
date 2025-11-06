'use client';

import { useState, useEffect } from 'react';
import { DataPoint } from '@/lib/types';
import { generateDataPoint } from '@/lib/dataGenerator';

export function useDataStream(interval = 1000) {
  const [data, setData] = useState<DataPoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;
    let timeoutId: NodeJS.Timeout;

    const updateData = () => {
      try {
        const newDataPoint = generateDataPoint();
        
        setData(prevData => {
          // Keep only last 50 data points for better performance
          const updatedData = [...prevData, newDataPoint];
          return updatedData.slice(-50);
        });
        
        setIsLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to generate data'));
        setIsLoading(false);
      }
    };

    const streamData = () => {
      updateData();
      if (mounted) {
        timeoutId = setTimeout(streamData, interval);
      }
    };

    streamData();

    return () => {
      mounted = false;
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [interval]);

  return { data, isLoading, error };
}