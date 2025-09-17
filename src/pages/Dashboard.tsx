import React, { useEffect, useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { MonitorCard } from '@/components/monitors/MonitorCard';
import { AlertNotification } from '@/components/alerts/AlertNotification';
import { PerformanceGraph } from '@/components/performance/PerformanceGraph';
import { AddMonitorForm } from '@/components/forms/AddMonitorForm';
import { Monitor, Alert } from '@/types';
import { 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  Activity,
  Plus,
  Eye 
} from 'lucide-react';
import { generateMockMetrics, mockUptimeCheck } from '@/services/mockApi';
import { Button } from '@/components/ui/Button';

export const Dashboard: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [showAddForm, setShowAddForm] = useState(false);
  const [performanceData, setPerformanceData] = useState<any[]>([]);

  const activeMonitors = state.monitors.filter(m => m.status !== 'paused');
  const upMonitors = state.monitors.filter(m => m.status === 'up');
  const downMonitors = state.monitors.filter(m => m.status === 'down');
  const activeAlerts = state.alerts.filter(a => a.status === 'active');
  const recentAlerts = state.alerts.slice(0, 3);

  const avgResponseTime = activeMonitors.length > 0 
    ? Math.round(activeMonitors.reduce((sum, m) => sum + (m.responseTime || 0), 0) / activeMonitors.length)
    : 0;

  const overallUptime = activeMonitors.length > 0
    ? (activeMonitors.reduce((sum, m) => sum + (m.uptime || 0), 0) / activeMonitors.length).toFixed(1)
    : '0.0';

  // Generate performance data for the main dashboard graph
  useEffect(() => {
    if (activeMonitors.length > 0) {
      const metrics = generateMockMetrics('dashboard', 24);
      setPerformanceData(metrics);
    }
  }, [activeMonitors.length]);

  // Simulate real-time monitoring
  useEffect(() => {
    const interval = setInterval(async () => {
      const monitorsToCheck = state.monitors.filter(m => m.status !== 'paused');
      
      for (const monitor of monitorsToCheck) {
        try {
          const result = await mockUptimeCheck(monitor.url);
          
          const updatedMonitor: Monitor = {
            ...monitor,
            status: result.status,
            responseTime: result.responseTime,
            lastCheck: new Date(),
            updatedAt: new Date(),
          };
          
          dispatch({ type: 'UPDATE_MONITOR', payload: updatedMonitor });
          
          // Create alert if status changed to down
          if (result.status === 'down' && monitor.status === 'up') {
            const newAlert: Alert = {
              alertId: `alert-${Date.now()}`,
              monitorId: monitor.monitorId,
              timestamp: new Date(),
              type: 'down',
              status: 'active',
              details: `Website is unreachable. Status code: ${result.statusCode}`,
              severity: 'critical',
            };
            
            dispatch({ type: 'ADD_ALERT', payload: newAlert });
          }
        } catch (error) {
          console.error(`Error checking monitor ${monitor.url}:`, error);
        }
      }
    }, 30000); // Check every 30 seconds for demo

    return () => clearInterval(interval);
  }, [state.monitors, dispatch]);

  const handleAddMonitor = async (monitorData: Omit<Monitor, 'monitorId' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    const newMonitor: Monitor = {
      ...monitorData,
      monitorId: `monitor-${Date.now()}`,
      userId: state.user?.userId || '1',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    dispatch({ type: 'ADD_MONITOR', payload: newMonitor });
    setShowAddForm(false);
  };

  const handleViewMonitorDetails = (monitor: Monitor) => {
    // Navigate to monitor details page
    console.log('View monitor details:', monitor);
  };

  const handleViewAlertDetails = (alert: Alert) => {
    // Navigate to alert details page
    console.log('View alert details:', alert);
  };

  const getMonitorByAlertId = (alertId: string) => {
    const alert = state.alerts.find(a => a.alertId === alertId);
    return alert ? state.monitors.find(m => m.monitorId === alert.monitorId) : undefined;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">
            Monitor your websites and stay informed about their performance
          </p>
        </div>
        
        <Button
          onClick={() => setShowAddForm(true)}
          className="w-full sm:w-auto flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Monitor</span>
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-success" />
              <div>
                <p className="text-2xl font-bold text-foreground">{overallUptime}%</p>
                <p className="text-sm text-muted-foreground">Overall Uptime</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <p className="text-2xl font-bold text-foreground">{avgResponseTime}ms</p>
                <p className="text-sm text-muted-foreground">Avg Response Time</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Activity className="h-5 w-5 text-success" />
              <div>
                <p className="text-2xl font-bold text-foreground">{upMonitors.length}</p>
                <p className="text-sm text-muted-foreground">Sites Online</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              <div>
                <p className="text-2xl font-bold text-foreground">{activeAlerts.length}</p>
                <p className="text-sm text-muted-foreground">Active Alerts</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Graph */}
      {performanceData.length > 0 && (
        <PerformanceGraph 
          data={performanceData}
          title="Response Time Trends"
          metric="loadTime"
          variant="line"
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monitors Overview */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">Your Monitors</h2>
            <Badge variant="secondary">{state.monitors.length} total</Badge>
          </div>

          {state.monitors.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No monitors yet</h3>
                <p className="text-muted-foreground mb-4">
                  Start monitoring your websites by adding your first monitor.
                </p>
                <Button
                  onClick={() => setShowAddForm(true)}
                  className="flex items-center space-x-2"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Your First Monitor</span>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {state.monitors.map((monitor) => (
                <MonitorCard
                  key={monitor.monitorId}
                  monitor={monitor}
                  onViewDetails={handleViewMonitorDetails}
                  onEdit={() => console.log('Edit monitor:', monitor)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Recent Alerts */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">Recent Alerts</h2>
            {activeAlerts.length > 0 && (
              <Badge variant="destructive">{activeAlerts.length} active</Badge>
            )}
          </div>

          {state.alerts.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <AlertTriangle className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
                <h3 className="font-semibold text-foreground mb-1">No alerts</h3>
                <p className="text-sm text-muted-foreground">
                  All your monitors are running smoothly.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {recentAlerts.map((alert) => {
                const monitor = getMonitorByAlertId(alert.alertId);
                return (
                  <AlertNotification
                    key={alert.alertId}
                    alert={alert}
                    monitorName={monitor?.name}
                    monitorUrl={monitor?.url}
                    onViewDetails={handleViewAlertDetails}
                  />
                );
              })}
              
              {state.alerts.length > 3 && (
                <Button variant="outline" className="w-full">
                  <Eye className="h-4 w-4 mr-2" />
                  View All Alerts
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Add Monitor Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-md">
            <AddMonitorForm
              onSubmit={handleAddMonitor}
              onCancel={() => setShowAddForm(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};