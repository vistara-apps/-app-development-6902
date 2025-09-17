export interface User {
  userId: string;
  email: string;
  subscriptionPlan: 'free' | 'pro' | 'team';
  createdAt: Date;
  updatedAt: Date;
}

export interface Monitor {
  monitorId: string;
  userId: string;
  url: string;
  name: string;
  checkInterval: number;
  status: 'up' | 'down' | 'paused';
  lastCheck: Date;
  responseTime?: number;
  uptime?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Alert {
  alertId: string;
  monitorId: string;
  timestamp: Date;
  type: 'down' | 'slow' | 'error' | 'recovered';
  status: 'active' | 'resolved';
  details: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface PerformanceMetric {
  metricId: string;
  monitorId: string;
  timestamp: Date;
  loadTime: number;
  errorRate: number;
  cpuUsage?: number;
  memoryUsage?: number;
  statusCode: number;
}

export interface Team {
  teamId: string;
  name: string;
  createdAt: Date;
}

export interface TeamMembership {
  teamId: string;
  userId: string;
  role: 'admin' | 'member' | 'viewer';
}

export interface RemediationSuggestion {
  id: string;
  monitorId: string;
  alertId: string;
  suggestion: string;
  category: 'server' | 'dns' | 'ssl' | 'performance' | 'network';
  priority: 'low' | 'medium' | 'high';
  estimatedTime: string;
}