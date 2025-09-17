import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { AlertNotification } from '@/components/alerts/AlertNotification';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Alert, RemediationSuggestion } from '@/types';
import { AlertTriangle, CheckCircle, Search, Filter, Lightbulb, ExternalLink } from 'lucide-react';
import { mockRemediationSuggestions } from '@/services/mockApi';

export const Alerts: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<RemediationSuggestion[]>([]);

  const statusOptions = [
    { value: 'all', label: 'All Alerts' },
    { value: 'active', label: 'Active' },
    { value: 'resolved', label: 'Resolved' },
  ];

  const severityOptions = [
    { value: 'all', label: 'All Severities' },
    { value: 'critical', label: 'Critical' },
    { value: 'high', label: 'High' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' },
  ];

  const filteredAlerts = state.alerts.filter(alert => {
    const monitor = state.monitors.find(m => m.monitorId === alert.monitorId);
    const monitorName = monitor?.name || '';
    
    const matchesSearch = monitorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.details.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || alert.status === statusFilter;
    const matchesSeverity = severityFilter === 'all' || alert.severity === severityFilter;
    
    return matchesSearch && matchesStatus && matchesSeverity;
  });

  const activeAlerts = state.alerts.filter(a => a.status === 'active');
  const resolvedToday = state.alerts.filter(a => 
    a.status === 'resolved' && 
    new Date(a.timestamp).toDateString() === new Date().toDateString()
  );

  const handleResolveAlert = (alert: Alert) => {
    const updatedAlert: Alert = {
      ...alert,
      status: 'resolved',
    };
    
    // Update alert in state
    const updatedAlerts = state.alerts.map(a => 
      a.alertId === alert.alertId ? updatedAlert : a
    );
    dispatch({ type: 'SET_ALERTS', payload: updatedAlerts });
  };

  const handleViewDetails = async (alert: Alert) => {
    setSelectedAlert(alert);
    setLoadingSuggestions(true);
    setSuggestions([]);

    try {
      const monitor = state.monitors.find(m => m.monitorId === alert.monitorId);
      if (monitor) {
        const remediationSuggestions = await mockRemediationSuggestions(alert, monitor);
        setSuggestions(remediationSuggestions);
      }
    } catch (error) {
      console.error('Error loading remediation suggestions:', error);
    } finally {
      setLoadingSuggestions(false);
    }
  };

  const getMonitorByAlert = (alert: Alert) => {
    return state.monitors.find(m => m.monitorId === alert.monitorId);
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="h-5 w-5 text-destructive" />;
      case 'high':
        return <AlertTriangle className="h-5 w-5 text-destructive" />;
      case 'medium':
        return <AlertTriangle className="h-5 w-5 text-warning" />;
      default:
        return <AlertTriangle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'server':
        return '🖥️';
      case 'dns':
        return '🌐';
      case 'ssl':
        return '🔒';
      case 'performance':
        return '⚡';
      case 'network':
        return '🔗';
      default:
        return '🔧';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Alerts</h1>
          <p className="text-muted-foreground">
            Monitor and manage all your website alerts
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          {activeAlerts.length > 0 && (
            <Badge variant="destructive">
              {activeAlerts.length} active
            </Badge>
          )}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <AlertTriangle className="h-5 w-5 text-destructive mr-2" />
              <div className="text-2xl font-bold text-destructive">{activeAlerts.length}</div>
            </div>
            <div className="text-sm text-muted-foreground">Active Alerts</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <CheckCircle className="h-5 w-5 text-success mr-2" />
              <div className="text-2xl font-bold text-success">{resolvedToday.length}</div>
            </div>
            <div className="text-sm text-muted-foreground">Resolved Today</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground">{state.alerts.length}</div>
            <div className="text-sm text-muted-foreground">Total Alerts</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search alerts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="w-full sm:w-40">
              <Select
                options={statusOptions}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              />
            </div>
            
            <div className="w-full sm:w-40">
              <Select
                options={severityOptions}
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alerts List */}
      {state.alerts.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <AlertTriangle className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
            <h3 className="text-xl font-semibold text-foreground mb-3">No alerts yet</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Great news! All your monitors are running smoothly. 
              You'll see alerts here when issues are detected.
            </p>
          </CardContent>
        </Card>
      ) : filteredAlerts.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No alerts found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredAlerts.map((alert) => {
            const monitor = getMonitorByAlert(alert);
            return (
              <AlertNotification
                key={alert.alertId}
                alert={alert}
                monitorName={monitor?.name}
                monitorUrl={monitor?.url}
                onViewDetails={handleViewDetails}
                onResolve={handleResolveAlert}
              />
            );
          })}
        </div>
      )}

      {/* Alert Details Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg shadow-float max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getSeverityIcon(selectedAlert.severity)}
                  <div>
                    <h2 className="text-xl font-semibold text-foreground capitalize">
                      {selectedAlert.type} Alert
                    </h2>
                    <p className="text-muted-foreground">
                      {getMonitorByAlert(selectedAlert)?.name}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  onClick={() => setSelectedAlert(null)}
                >
                  ×
                </Button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Alert Details */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">Alert Details</h3>
                <div className="bg-background rounded-lg p-4 space-y-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Severity:</span>
                      <Badge 
                        variant={selectedAlert.severity === 'critical' ? 'destructive' : 'warning'}
                        className="ml-2"
                      >
                        {selectedAlert.severity}
                      </Badge>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-muted-foreground">Status:</span>
                      <Badge 
                        variant={selectedAlert.status === 'active' ? 'destructive' : 'success'}
                        className="ml-2"
                      >
                        {selectedAlert.status}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-muted-foreground">Description:</span>
                    <p className="text-sm text-foreground mt-1">{selectedAlert.details}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-muted-foreground">Timestamp:</span>
                    <p className="text-sm text-foreground mt-1">
                      {selectedAlert.timestamp.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Remediation Suggestions */}
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <Lightbulb className="h-5 w-5 text-warning" />
                  <h3 className="text-lg font-semibold text-foreground">AI-Powered Remediation Suggestions</h3>
                </div>
                
                {loadingSuggestions ? (
                  <div className="bg-background rounded-lg p-6 text-center">
                    <div className="animate-pulse-slow">
                      <Lightbulb className="h-8 w-8 text-warning mx-auto mb-3" />
                      <p className="text-muted-foreground">Analyzing issue and generating suggestions...</p>
                    </div>
                  </div>
                ) : suggestions.length > 0 ? (
                  <div className="space-y-3">
                    {suggestions.map((suggestion) => (
                      <Card key={suggestion.id} className="border-l-4 border-l-warning">
                        <CardContent className="p-4">
                          <div className="flex items-start space-x-3">
                            <div className="text-2xl flex-shrink-0">
                              {getCategoryIcon(suggestion.category)}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <Badge variant="secondary" size="sm">
                                  {suggestion.category}
                                </Badge>
                                <Badge 
                                  variant={suggestion.priority === 'high' ? 'destructive' : 'secondary'}
                                  size="sm"
                                >
                                  {suggestion.priority} priority
                                </Badge>
                                <span className="text-xs text-muted-foreground">
                                  ~{suggestion.estimatedTime}
                                </span>
                              </div>
                              <p className="text-sm text-foreground">{suggestion.suggestion}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="bg-background rounded-lg p-6 text-center">
                    <Lightbulb className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground">No specific suggestions available for this alert type.</p>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
                {selectedAlert.status === 'active' && (
                  <Button
                    onClick={() => {
                      handleResolveAlert(selectedAlert);
                      setSelectedAlert(null);
                    }}
                    className="w-full sm:w-auto"
                  >
                    Mark as Resolved
                  </Button>
                )}
                
                <Button
                  variant="outline"
                  onClick={() => {
                    const monitor = getMonitorByAlert(selectedAlert);
                    if (monitor?.url) {
                      window.open(monitor.url, '_blank');
                    }
                  }}
                  className="w-full sm:w-auto flex items-center space-x-2"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Visit Website</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};