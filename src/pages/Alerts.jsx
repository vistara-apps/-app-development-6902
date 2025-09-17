import React, { useState } from 'react'
import { Filter, Search, CheckCircle, AlertTriangle, Clock } from 'lucide-react'
import { useApp } from '../context/AppContext'
import AlertNotification from '../components/AlertNotification'

const Alerts = () => {
  const { alerts, monitors, resolveAlert } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [severityFilter, setSeverityFilter] = useState('all')

  const filteredAlerts = alerts.filter(alert => {
    const monitor = monitors.find(m => m.monitorId === alert.monitorId)
    const matchesSearch = monitor?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.details.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || alert.status === statusFilter
    const matchesSeverity = severityFilter === 'all' || alert.severity === severityFilter
    return matchesSearch && matchesStatus && matchesSeverity
  })

  const activeAlertsCount = alerts.filter(alert => alert.status === 'active').length
  const resolvedAlertsCount = alerts.filter(alert => alert.status === 'resolved').length
  const criticalAlertsCount = alerts.filter(alert => alert.severity === 'critical' && alert.status === 'active').length

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Alerts</h1>
          <p className="text-muted-foreground mt-1">
            Monitor and manage your website alerts and incidents
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Active Alerts</p>
              <p className="text-2xl font-bold text-red-400">{activeAlertsCount}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-400" />
          </div>
        </div>
        
        <div className="glass-card p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Critical Alerts</p>
              <p className="text-2xl font-bold text-red-500">{criticalAlertsCount}</p>
            </div>
            <Clock className="w-8 h-8 text-red-500" />
          </div>
        </div>
        
        <div className="glass-card p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Resolved Today</p>
              <p className="text-2xl font-bold text-green-400">{resolvedAlertsCount}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-400" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <input
            type="text"
            placeholder="Search alerts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="pl-10 pr-8 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
        <div className="relative">
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
          >
            <option value="all">All Severity</option>
            <option value="critical">Critical</option>
            <option value="warning">Warning</option>
            <option value="info">Info</option>
          </select>
        </div>
      </div>

      {/* Alerts List */}
      {filteredAlerts.length === 0 ? (
        <div className="glass-card p-12 rounded-lg text-center">
          <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No alerts found</h3>
          <p className="text-muted-foreground">
            {searchTerm || statusFilter !== 'all' || severityFilter !== 'all'
              ? 'Try adjusting your search or filter criteria'
              : 'No alerts have been triggered yet. Your monitors are running smoothly!'
            }
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAlerts
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .map((alert) => (
              <AlertNotification
                key={alert.alertId}
                alert={alert}
                monitor={monitors.find(m => m.monitorId === alert.monitorId)}
                onResolve={resolveAlert}
              />
            ))}
        </div>
      )}

      {/* AI Remediation Suggestions */}
      {activeAlertsCount > 0 && (
        <div className="glass-card p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            AI Remediation Suggestions
          </h3>
          <div className="space-y-4">
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <h4 className="font-medium text-blue-400 mb-2">Connection Timeout Issues</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Your website appears to be unreachable. Here are some common fixes:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Check if your web server is running and responding</li>
                <li>Verify DNS configuration and domain settings</li>
                <li>Review firewall rules and security groups</li>
                <li>Monitor server resource usage (CPU, Memory, Disk)</li>
              </ul>
            </div>
            
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
              <h4 className="font-medium text-yellow-400 mb-2">Performance Degradation</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Response times are higher than normal. Consider these optimizations:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Enable gzip compression for faster content delivery</li>
                <li>Optimize database queries and add proper indexing</li>
                <li>Implement caching strategies (Redis, Memcached)</li>
                <li>Consider using a CDN for static assets</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Alerts