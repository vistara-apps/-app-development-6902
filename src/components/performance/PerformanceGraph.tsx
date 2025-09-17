import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { PerformanceMetric } from '@/types';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { format } from 'date-fns';

interface PerformanceGraphProps {
  data: PerformanceMetric[];
  variant?: 'line' | 'bar';
  title?: string;
  metric?: 'loadTime' | 'errorRate' | 'cpuUsage' | 'memoryUsage';
  className?: string;
}

export const PerformanceGraph: React.FC<PerformanceGraphProps> = ({ 
  data, 
  variant = 'line',
  title = 'Performance Metrics',
  metric = 'loadTime',
  className 
}) => {
  const chartData = data.map(item => ({
    time: format(item.timestamp, 'HH:mm'),
    fullTime: format(item.timestamp, 'MMM dd, HH:mm'),
    value: item[metric],
    loadTime: item.loadTime,
    errorRate: item.errorRate,
    cpuUsage: item.cpuUsage,
    memoryUsage: item.memoryUsage,
  }));

  const getMetricLabel = () => {
    switch (metric) {
      case 'loadTime':
        return 'Response Time (ms)';
      case 'errorRate':
        return 'Error Rate (%)';
      case 'cpuUsage':
        return 'CPU Usage (%)';
      case 'memoryUsage':
        return 'Memory Usage (%)';
      default:
        return 'Value';
    }
  };

  const getMetricColor = () => {
    switch (metric) {
      case 'loadTime':
        return '#3b82f6'; // blue
      case 'errorRate':
        return '#ef4444'; // red
      case 'cpuUsage':
        return '#f59e0b'; // orange
      case 'memoryUsage':
        return '#10b981'; // green
      default:
        return '#6b7280'; // gray
    }
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-surface border border-border rounded-lg p-3 shadow-float">
          <p className="text-sm font-medium text-foreground mb-2">{data.fullTime}</p>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">
              Response Time: <span className="font-medium text-foreground">{data.loadTime}ms</span>
            </p>
            <p className="text-sm text-muted-foreground">
              Error Rate: <span className="font-medium text-foreground">{data.errorRate?.toFixed(1)}%</span>
            </p>
            {data.cpuUsage && (
              <p className="text-sm text-muted-foreground">
                CPU Usage: <span className="font-medium text-foreground">{data.cpuUsage?.toFixed(1)}%</span>
              </p>
            )}
            {data.memoryUsage && (
              <p className="text-sm text-muted-foreground">
                Memory Usage: <span className="font-medium text-foreground">{data.memoryUsage?.toFixed(1)}%</span>
              </p>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className={className}>
      <CardHeader>
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground">{getMetricLabel()}</p>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {variant === 'line' ? (
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 91%)" />
                <XAxis 
                  dataKey="time" 
                  stroke="hsl(220 20% 50%)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="hsl(220 20% 50%)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke={getMetricColor()}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: getMetricColor() }}
                />
              </LineChart>
            ) : (
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 91%)" />
                <XAxis 
                  dataKey="time" 
                  stroke="hsl(220 20% 50%)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="hsl(220 20% 50%)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="value"
                  fill={getMetricColor()}
                  radius={[2, 2, 0, 0]}
                />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};