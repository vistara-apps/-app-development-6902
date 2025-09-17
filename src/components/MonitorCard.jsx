import React from 'react'
import { ExternalLink, TrendingUp, TrendingDown, Clock } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

const MonitorCard = ({ monitor, onClick }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'up':
        return 'text-green-400'
      case 'down':
        return 'text-red-400'
      case 'warning':
        return 'text-yellow-400'
      default:
        return 'text-gray-400'
    }
  }

  const getStatusIndicator = (status) => {
    switch (status) {
      case 'up':
        return 'status-up'
      case 'down':
        return 'status-down'
      case 'warning':
        return 'status-warning'
      default:
        return 'bg-gray-400'
    }
  }

  const getUptimeColor = (uptime) => {
    if (uptime >= 99) return 'text-green-400'
    if (uptime >= 95) return 'text-yellow-400'
    return 'text-red-400'
  }

  return (
    <div 
      className="glass-card p-6 rounded-lg hover:bg-accent/50 transition-all duration-300 cursor-pointer group"
      onClick={() => onClick(monitor)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`status-indicator ${getStatusIndicator(monitor.status)}`} />
          <div>
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
              {monitor.name}
            </h3>
            <p className="text-sm text-muted-foreground">{monitor.url}</p>
          </div>
        </div>
        <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Uptime</p>
          <p className={`text-lg font-semibold ${getUptimeColor(monitor.uptime)}`}>
            {monitor.uptime}%
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Avg Response</p>
          <p className="text-lg font-semibold text-foreground">
            {monitor.avgResponseTime}ms
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center space-x-1">
          <Clock className="w-3 h-3" />
          <span>Last check: {formatDistanceToNow(monitor.lastCheck, { addSuffix: true })}</span>
        </div>
        <div className={`flex items-center space-x-1 ${getStatusColor(monitor.status)}`}>
          {monitor.status === 'up' ? (
            <TrendingUp className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          <span className="capitalize">{monitor.status}</span>
        </div>
      </div>
    </div>
  )
}

export default MonitorCard