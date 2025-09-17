import React from 'react'
import { AlertTriangle, CheckCircle, XCircle, Clock, X } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

const AlertNotification = ({ alert, monitor, onResolve, onDismiss }) => {
  const getAlertIcon = (type, severity) => {
    if (alert.status === 'resolved') {
      return <CheckCircle className="w-5 h-5 text-green-400" />
    }
    
    switch (severity) {
      case 'critical':
        return <XCircle className="w-5 h-5 text-red-400" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-400" />
      default:
        return <Clock className="w-5 h-5 text-blue-400" />
    }
  }

  const getAlertColor = (severity, status) => {
    if (status === 'resolved') return 'border-green-500/20 bg-green-500/5'
    
    switch (severity) {
      case 'critical':
        return 'border-red-500/20 bg-red-500/5'
      case 'warning':
        return 'border-yellow-500/20 bg-yellow-500/5'
      default:
        return 'border-blue-500/20 bg-blue-500/5'
    }
  }

  return (
    <div className={`p-4 rounded-lg border ${getAlertColor(alert.severity, alert.status)} relative group`}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 pt-0.5">
          {getAlertIcon(alert.type, alert.severity)}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                {monitor?.name || 'Unknown Monitor'}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {alert.details}
              </p>
              <p className="text-xs text-muted-foreground mt-2 flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>{formatDistanceToNow(alert.timestamp, { addSuffix: true })}</span>
              </p>
            </div>
            
            <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
              {alert.status === 'active' && onResolve && (
                <button
                  onClick={() => onResolve(alert.alertId)}
                  className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded hover:bg-primary/80 transition-colors"
                >
                  Resolve
                </button>
              )}
              {onDismiss && (
                <button
                  onClick={() => onDismiss(alert.alertId)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AlertNotification