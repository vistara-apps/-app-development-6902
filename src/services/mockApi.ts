import { Monitor, Alert, PerformanceMetric, RemediationSuggestion } from '@/types';

// Mock UptimeRobot API responses
export const mockUptimeCheck = async (url: string): Promise<{
  status: 'up' | 'down';
  responseTime: number;
  statusCode: number;
}> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));
  
  // Simulate occasional downtime
  const isDown = Math.random() < 0.1;
  
  return {
    status: isDown ? 'down' : 'up',
    responseTime: isDown ? 0 : Math.floor(100 + Math.random() * 400),
    statusCode: isDown ? 0 : 200,
  };
};

// Mock OpenAI API for remediation suggestions
export const mockRemediationSuggestions = async (
  alert: Alert,
  monitor: Monitor
): Promise<RemediationSuggestion[]> => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const suggestions: RemediationSuggestion[] = [];
  
  if (alert.type === 'down') {
    suggestions.push({
      id: `sug-${Date.now()}-1`,
      monitorId: monitor.monitorId,
      alertId: alert.alertId,
      suggestion: 'Check server status and restart if necessary. Verify that the web server process is running.',
      category: 'server',
      priority: 'high',
      estimatedTime: '5-10 minutes',
    });
    
    suggestions.push({
      id: `sug-${Date.now()}-2`,
      monitorId: monitor.monitorId,
      alertId: alert.alertId,
      suggestion: 'Verify DNS resolution is working correctly. Use tools like nslookup or dig to check DNS records.',
      category: 'dns',
      priority: 'medium',
      estimatedTime: '2-5 minutes',
    });
  } else if (alert.type === 'slow') {
    suggestions.push({
      id: `sug-${Date.now()}-3`,
      monitorId: monitor.monitorId,
      alertId: alert.alertId,
      suggestion: 'Check server CPU and memory usage. Consider scaling resources if consistently high.',
      category: 'performance',
      priority: 'medium',
      estimatedTime: '10-15 minutes',
    });
    
    suggestions.push({
      id: `sug-${Date.now()}-4`,
      monitorId: monitor.monitorId,
      alertId: alert.alertId,
      suggestion: 'Review database query performance and optimize slow queries. Check for indexing opportunities.',
      category: 'performance',
      priority: 'medium',
      estimatedTime: '30-60 minutes',
    });
  }
  
  return suggestions;
};

// Generate mock performance metrics
export const generateMockMetrics = (monitorId: string, count: number = 24): PerformanceMetric[] => {
  const metrics: PerformanceMetric[] = [];
  const now = Date.now();
  
  for (let i = count - 1; i >= 0; i--) {
    const timestamp = new Date(now - i * 60 * 60 * 1000); // Hourly data
    const baseLoadTime = 200 + Math.random() * 200;
    const loadTime = Math.max(50, baseLoadTime + (Math.random() - 0.5) * 100);
    
    metrics.push({
      metricId: `metric-${monitorId}-${i}`,
      monitorId,
      timestamp,
      loadTime: Math.round(loadTime),
      errorRate: Math.random() * 5, // 0-5% error rate
      cpuUsage: 30 + Math.random() * 40,
      memoryUsage: 40 + Math.random() * 30,
      statusCode: Math.random() < 0.05 ? 500 : 200,
    });
  }
  
  return metrics;
};