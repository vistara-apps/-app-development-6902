import React, { useState } from 'react'
import { Plus, Search, Filter, MoreVertical, Edit, Trash2, ExternalLink } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { formatDistanceToNow } from 'date-fns'
import AddMonitorForm from '../components/AddMonitorForm'

const Monitors = () => {
  const { monitors, addMonitor, updateMonitor, deleteMonitor } = useApp()
  const [showAddForm, setShowAddForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [activeDropdown, setActiveDropdown] = useState(null)

  const filteredMonitors = monitors.filter(monitor => {
    const matchesSearch = monitor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         monitor.url.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || monitor.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleAddMonitor = (monitorData) => {
    addMonitor(monitorData)
    setShowAddForm(false)
  }

  const handleDeleteMonitor = (monitorId) => {
    if (window.confirm('Are you sure you want to delete this monitor?')) {
      deleteMonitor(monitorId)
    }
    setActiveDropdown(null)
  }

  const getStatusBadge = (status) => {
    const baseClasses = "px-2 py-1 rounded-full text-xs font-medium"
    switch (status) {
      case 'up':
        return `${baseClasses} bg-green-500/20 text-green-400`
      case 'down':
        return `${baseClasses} bg-red-500/20 text-red-400`
      case 'warning':
        return `${baseClasses} bg-yellow-500/20 text-yellow-400`
      default:
        return `${baseClasses} bg-gray-500/20 text-gray-400`
    }
  }

  const getUptimeColor = (uptime) => {
    if (uptime >= 99) return 'text-green-400'
    if (uptime >= 95) return 'text-yellow-400'
    return 'text-red-400'
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Monitors</h1>
          <p className="text-muted-foreground mt-1">
            Manage and configure your website monitors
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

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <input
            type="text"
            placeholder="Search monitors..."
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
            <option value="up">Up</option>
            <option value="down">Down</option>
            <option value="warning">Warning</option>
          </select>
        </div>
      </div>

      {/* Monitors Table */}
      {filteredMonitors.length === 0 ? (
        <div className="glass-card p-12 rounded-lg text-center">
          <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No monitors found</h3>
          <p className="text-muted-foreground mb-6">
            {searchTerm || statusFilter !== 'all' 
              ? 'Try adjusting your search or filter criteria'
              : 'Start monitoring your websites by adding your first monitor'
            }
          </p>
          {!searchTerm && statusFilter === 'all' && (
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/80 transition-colors"
            >
              Add Your First Monitor
            </button>
          )}
        </div>
      ) : (
        <div className="glass-card rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Monitor</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Uptime</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Response Time</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Last Check</th>
                  <th className="text-right py-3 px-6 text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredMonitors.map((monitor) => (
                  <tr key={monitor.monitorId} className="hover:bg-accent/50 transition-colors">
                    <td className="py-4 px-6">
                      <div>
                        <div className="font-medium text-foreground">{monitor.name}</div>
                        <div className="text-sm text-muted-foreground flex items-center space-x-1">
                          <span>{monitor.url}</span>
                          <ExternalLink className="w-3 h-3" />
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={getStatusBadge(monitor.status)}>
                        {monitor.status.charAt(0).toUpperCase() + monitor.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`font-medium ${getUptimeColor(monitor.uptime)}`}>
                        {monitor.uptime}%
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-foreground">{monitor.avgResponseTime}ms</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-muted-foreground text-sm">
                        {formatDistanceToNow(monitor.lastCheck, { addSuffix: true })}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="relative">
                        <button
                          onClick={() => setActiveDropdown(activeDropdown === monitor.monitorId ? null : monitor.monitorId)}
                          className="text-muted-foreground hover:text-foreground transition-colors p-1"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                        {activeDropdown === monitor.monitorId && (
                          <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-lg shadow-lg z-50">
                            <div className="py-1">
                              <button
                                onClick={() => {
                                  // Edit functionality would go here
                                  setActiveDropdown(null)
                                }}
                                className="flex items-center space-x-2 w-full text-left px-4 py-2 text-sm text-popover-foreground hover:bg-accent transition-colors"
                              >
                                <Edit className="w-4 h-4" />
                                <span>Edit</span>
                              </button>
                              <button
                                onClick={() => handleDeleteMonitor(monitor.monitorId)}
                                className="flex items-center space-x-2 w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-accent transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                                <span>Delete</span>
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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

export default Monitors