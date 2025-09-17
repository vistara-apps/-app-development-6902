import React, { useState } from 'react'
import { Activity, TrendingUp, AlertTriangle, Clock, Plus } from 'lucide-react'
import { useApp } from '../context/AppContext'
import MonitorCard from '../components/MonitorCard'
import AlertNotification from '../components/AlertNotification'
import PerformanceGraph from '../components/PerformanceGraph'
import AddMonitorForm from '../components/AddMonitorForm'

const Dashboard = () => {
  const { monitors, alerts, resolveAlert, addMonitor, generatePerformanceData } = useApp()
  const [showAddForm, setShowAddForm] = useState(false)
  const [selectedMonitor, setSelectedMonitor] = useState(null)

  const activeAlerts = alerts.filter(alert => alert.status === 'active')
  const totalUptime = monitors.length > 0 
    ? (monitors.reduce((sum, m) => sum + m.uptime, 0) / monitors.length).toFixed(1)
    : 0
  const avgResponseTime = monitors.length > 0
    ? Math.round(monitors.reduce((sum, m) => sum + m.avgResponseTime, 0) / monitors.length)
    : 0

  const handleAddMonitor = (monitorData) => {
    addMonitor(monitorData)
    setShowAddForm(false)
  }

  const handleMonitorClick = (monitor) => {
    setSelectedMonitor(monitor)
  }

  const performanceData = selectedMonitor 
    ? generatePerformanceData(selectedMonitor.monitorId)
    : []

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Monitor your websites and get instant alerts when issues arise
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="mt-4 sm:mt-0 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/80 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Monitor</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Total Monitors</p>
              <p className="text-2xl font-bold text-foreground">{monitors.length}</p>
            </div>
            <Activity className="w-8 h-8 text-primary" />
          </div>
        </div>
        
        <div className="glass-card p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Average Uptime</p>
              <p className="text-2xl font-bold text-green-400">{totalUptime}%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-400" />
          </div>
        </div>
        
        <div className="glass-card p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Active Alerts</p>
              <p className="text-2xl font-bold text-red-400">{activeAlerts.length}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-400" />
          </div>
        </div>
        
        <div className="glass-card p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Avg Response</p>
              <p className="text-2xl font-bold text-foreground">{avgResponseTime}ms</p>
            </div>
            <Clock className="w-8 h-8 text-blue-400" />
          </div>
        </div>
      </div>

      {/* Active Alerts */}
      {activeAlerts.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">Active Alerts</h2>
          <div className="space-y-3">
            {activeAlerts.slice(0, 3).map(alert => (
              <AlertNotification
                key={alert.alertId}
                alert={alert}
                monitor={monitors.find(m => m.monitorId === alert.monitorId)}
                onResolve={resolveAlert}
              />
            ))}
          </div>
        </div>
      )}

      {/* Monitors Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">Your Monitors</h2>
          {selectedMonitor && (
            <button
              onClick={() => setSelectedMonitor(null)}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Clear selection
            </button>
          )}
        </div>
        
        {monitors.length === 0 ? (
          <div className="glass-card p-12 rounded-lg text-center">
            <Activity className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No monitors yet</h3>
            <p className="text-muted-foreground mb-6">
              Start monitoring your websites by adding your first monitor
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/80 transition-colors"
            >
              Add Your First Monitor
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {monitors.map(monitor => (
              <MonitorCard
                key={monitor.monitorId}
                monitor={monitor}
                onClick={handleMonitorClick}
              />
            ))}
          </div>
        )}
      </div>

      {/* Performance Graph */}
      {selectedMonitor && performanceData.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Performance for {selectedMonitor.name}
          </h2>
          <PerformanceGraph data={performanceData} />
        </div>
      )}

      {/* Add Monitor Form */}
      <AddMonitorForm
        isOpen={showAddForm}
        onAdd={handleAddMonitor}
        onCancel={() => setShowAddForm(false)}
      />
    </div>
  )
}

export default Dashboard