import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { MonitorCard } from '@/components/monitors/MonitorCard';
import { AddMonitorForm } from '@/components/forms/AddMonitorForm';
import { PerformanceGraph } from '@/components/performance/PerformanceGraph';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Monitor } from '@/types';
import { Plus, Search, Filter, Activity } from 'lucide-react';
import { generateMockMetrics } from '@/services/mockApi';

export const Monitors: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedMonitor, setSelectedMonitor] = useState<Monitor | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const statusOptions = [
    { value: 'all', label: 'All Monitors' },
    { value: 'up', label: 'Online' },
    { value: 'down', label: 'Offline' },
    { value: 'paused', label: 'Paused' },
  ];

  const filteredMonitors = state.monitors.filter(monitor => {
    const matchesSearch = monitor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         monitor.url.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || monitor.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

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

  const handleViewDetails = (monitor: Monitor) => {
    setSelectedMonitor(monitor);
  };

  const handleEditMonitor = (monitor: Monitor) => {
    console.log('Edit monitor:', monitor);
    // Implement edit functionality
  };

  const getPerformanceData = (monitor: Monitor) => {
    return generateMockMetrics(monitor.monitorId, 24);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Monitors</h1>
          <p className="text-muted-foreground">
            Manage and monitor all your websites in one place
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

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search monitors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="w-full sm:w-48">
              <Select
                options={statusOptions}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Monitors Grid */}
      {state.monitors.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Activity className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
            <h3 className="text-xl font-semibold text-foreground mb-3">No monitors yet</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Start monitoring your websites by adding your first monitor. 
              Get instant alerts when your sites go down.
            </p>
            <Button
              onClick={() => setShowAddForm(true)}
              size="lg"
              className="flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>Add Your First Monitor</span>
            </Button>
          </CardContent>
        </Card>
      ) : filteredMonitors.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No monitors found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Summary Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-foreground">{state.monitors.length}</div>
                <div className="text-sm text-muted-foreground">Total Monitors</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-success">
                  {state.monitors.filter(m => m.status === 'up').length}
                </div>
                <div className="text-sm text-muted-foreground">Online</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-destructive">
                  {state.monitors.filter(m => m.status === 'down').length}
                </div>
                <div className="text-sm text-muted-foreground">Offline</div>
              </CardContent>
            </Card>
          </div>

          {/* Monitors List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredMonitors.map((monitor) => (
              <MonitorCard
                key={monitor.monitorId}
                monitor={monitor}
                onViewDetails={handleViewDetails}
                onEdit={handleEditMonitor}
              />
            ))}
          </div>
        </div>
      )}

      {/* Monitor Details Modal */}
      {selectedMonitor && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg shadow-float max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-foreground">{selectedMonitor.name}</h2>
                  <p className="text-muted-foreground">{selectedMonitor.url}</p>
                </div>
                <Button
                  variant="ghost"
                  onClick={() => setSelectedMonitor(null)}
                >
                  ×
                </Button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">
                    {selectedMonitor.uptime?.toFixed(1)}%
                  </div>
                  <div className="text-sm text-muted-foreground">Uptime</div>
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">
                    {selectedMonitor.responseTime}ms
                  </div>
                  <div className="text-sm text-muted-foreground">Response Time</div>
                </div>
                
                <div className="text-center">
                  <Badge 
                    variant={selectedMonitor.status === 'up' ? 'success' : 'destructive'}
                    className="text-sm"
                  >
                    {selectedMonitor.status === 'up' ? 'Online' : 'Offline'}
                  </Badge>
                </div>
              </div>

              <PerformanceGraph
                data={getPerformanceData(selectedMonitor)}
                title="24-Hour Performance"
                metric="loadTime"
                variant="line"
              />
            </div>
          </div>
        </div>
      )}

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