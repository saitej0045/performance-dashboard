"use client";

import React from "react";
import { useDataStream } from "@/hooks/useDataStream";
import { LineChart } from "@/components/charts/LineChart";
import { PerformanceMonitor } from "@/components/ui/PerformanceMonitor";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function DashboardPage() {
  const { data = [], isLoading, error } = useDataStream();

  // Error state with better styling and error details
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-xl mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h2 className="text-red-800 font-semibold mb-2">Error Loading Data</h2>
            <p className="text-red-600">{error.message}</p>
          </div>
        </div>
      </div>
    );
  }

  // Loading state with spinner
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">
        <div className="text-gray-600">
          <div className="animate-spin h-8 w-8 border-4 border-gray-300 border-t-blue-600 rounded-full mb-4 mx-auto" />
          <p>Loading performance data...</p>
        </div>
      </div>
    );
  }
  // Main dashboard content
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Performance Dashboard</h1>
      
        
        {/* Performance metrics grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="space-y-1">
              <CardTitle className="text-gray-900">CPU Usage</CardTitle>
            </CardHeader>
            <CardContent>
              {data.length > 0 ? (
                <LineChart 
                  data={data} 
                  dataKey="cpuUsage" 
                  strokeColor="#2563eb" 
                />
              ) : (
                <p className="text-gray-500 text-sm text-center py-4">No data available</p>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="space-y-1">
              <CardTitle className="text-gray-900">Memory Usage</CardTitle>
            </CardHeader>
            <CardContent>
              {data.length > 0 ? (
                <LineChart 
                  data={data} 
                  dataKey="memoryUsage" 
                  strokeColor="#16a34a" 
                />
              ) : (
                <p className="text-gray-500 text-sm text-center py-4">No data available</p>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="space-y-1">
              <CardTitle className="text-gray-900">Network Usage</CardTitle>
            </CardHeader>
            <CardContent>
              {data.length > 0 ? (
                <LineChart 
                  data={data} 
                  dataKey="networkTraffic" 
                  strokeColor="#9333ea" 
                />
              ) : (
                <p className="text-gray-500 text-sm text-center py-4">No data available</p>
              )}
            </CardContent>
          </Card>
        </div>
 <h2 className="text-lg text-gray-600 mb-6">System Summary</h2>
        {/* Performance monitor section */}
        <div className="mt-6">
          <PerformanceMonitor />
        </div>
      </div>
    </div>
  );
}