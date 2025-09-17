import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: '1',
    email: 'john@example.com',
    subscriptionPlan: 'Pro',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date()
  })

  const [monitors, setMonitors] = useState([
    {
      monitorId: '1',
      userId: '1',
      url: 'https://example.com',
      name: 'Main Website',
      checkInterval: 300,
      status: 'up',
      lastCheck: new Date(),
      uptime: 99.9,
      avgResponseTime: 245,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date()
    },
    {
      monitorId: '2',
      userId: '1',
      url: 'https://api.example.com',
      name: 'API Server',
      checkInterval: 120,
      status: 'warning',
      lastCheck: new Date(),
      uptime: 98.5,
      avgResponseTime: 1200,
      createdAt: new Date('2024-01-02'),
      updatedAt: new Date()
    },
    {
      monitorId: '3',
      userId: '1',
      url: 'https://blog.example.com',
      name: 'Blog',
      checkInterval: 600,
      status: 'down',
      lastCheck: new Date(),
      uptime: 95.2,
      avgResponseTime: 0,
      createdAt: new Date('2024-01-03'),
      updatedAt: new Date()
    }
  ])

  const [alerts, setAlerts] = useState([
    {
      alertId: '1',
      monitorId: '3',
      timestamp: new Date(),
      type: 'downtime',
      status: 'active',
      details: 'Website is unreachable - Connection timeout',
      severity: 'critical'
    },
    {
      alertId: '2',
      monitorId: '2',
      timestamp: new Date(Date.now() - 300000),
      type: 'performance',
      status: 'active',
      details: 'Response time exceeded 1000ms threshold',
      severity: 'warning'
    },
    {
      alertId: '3',
      monitorId: '1',
      timestamp: new Date(Date.now() - 3600000),
      type: 'downtime',
      status: 'resolved',
      details: 'Website was unreachable for 2 minutes',
      severity: 'critical'
    }
  ])

  const [performanceMetrics, setPerformanceMetrics] = useState([])

  const addMonitor = (monitor) => {
    const newMonitor = {
      ...monitor,
      monitorId: Date.now().toString(),
      userId: user.userId,
      status: 'up',
      lastCheck: new Date(),
      uptime: 100,
      avgResponseTime: Math.floor(Math.random() * 500) + 100,
      createdAt: new Date(),
      updatedAt: new Date()
    }
    setMonitors(prev => [...prev, newMonitor])
  }

  const updateMonitor = (monitorId, updates) => {
    setMonitors(prev => 
      prev.map(monitor => 
        monitor.monitorId === monitorId 
          ? { ...monitor, ...updates, updatedAt: new Date() }
          : monitor
      )
    )
  }

  const deleteMonitor = (monitorId) => {
    setMonitors(prev => prev.filter(monitor => monitor.monitorId !== monitorId))
    setAlerts(prev => prev.filter(alert => alert.monitorId !== monitorId))
  }

  const getMonitorByUrl = (url) => {
    return monitors.find(monitor => monitor.url === url)
  }

  const getActiveAlerts = () => {
    return alerts.filter(alert => alert.status === 'active')
  }

  const resolveAlert = (alertId) => {
    setAlerts(prev =>
      prev.map(alert =>
        alert.alertId === alertId
          ? { ...alert, status: 'resolved' }
          : alert
      )
    )
  }

  const generatePerformanceData = (monitorId) => {
    const monitor = monitors.find(m => m.monitorId === monitorId)
    if (!monitor) return []

    const data = []
    const now = new Date()
    
    for (let i = 23; i >= 0; i--) {
      const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000)
      data.push({
        timestamp,
        loadTime: Math.floor(Math.random() * 1000) + 100,
        uptime: Math.random() > 0.1 ? 100 : 0,
        errorRate: Math.random() * 5
      })
    }
    
    return data
  }

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setMonitors(prev => 
        prev.map(monitor => ({
          ...monitor,
          lastCheck: new Date(),
          avgResponseTime: Math.floor(Math.random() * 500) + 100
        }))
      )
    }, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }, [])

  const value = {
    user,
    monitors,
    alerts,
    performanceMetrics,
    addMonitor,
    updateMonitor,
    deleteMonitor,
    getMonitorByUrl,
    getActiveAlerts,
    resolveAlert,
    generatePerformanceData
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}