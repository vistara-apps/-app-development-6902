import React from 'react';
import { Alert } from '@/types';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { AlertTriangle, Info, CheckCircle, Clock, ExternalLink } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface AlertNotificationProps {
  alert: Alert;
  monitorName?: string;
  monitorUrl?: string;
  variant?: 'info' | 'alert';
  onViewDetails?: (alert: Alert) => void;
  onResolve?: (alert: Alert) => void;
}

export const AlertNotification: React.FC<AlertNotificationProps> = ({ 
  alert, 
  monitorName,
  monitorUrl,
  variant = 'alert',
  onViewDetails,
  onResolve 
}) => {
  const getIcon = () => {
    switch (alert.type) {
      case 'down':
        return <AlertTriangle className="h-5 w-5 text-destructive" />;
      case 'slow':
        return <Clock className="h-5 w-5 text-warning" />;
      case 'error':
        return <AlertTriangle className="h-5 w-5 text-destructive" />;
      case 'recovered':
        return <CheckCircle className="h-5 w-5 text-success" />;
      default:
        return <Info className="h-5 w-5 text-primary" />;
    }
  };

  const getSeverityBadge = () => {
    switch (alert.severity) {
      case 'critical':
        return <Badge variant="destructive">Critical</Badge>;
      case 'high':
        return <Badge variant="destructive">High</Badge>;
      case 'medium':
        return <Badge variant="warning">Medium</Badge>;
      case 'low':
        return <Badge variant="secondary">Low</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getStatusBadge = () => {
    switch (alert.status) {
      case 'active':
        return <Badge variant="destructive">Active</Badge>;
      case 'resolved':
        return <Badge variant="success">Resolved</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getCardBorderClass = () => {
    if (alert.status === 'resolved') return 'border-l-4 border-l-success';
    
    switch (alert.severity) {
      case 'critical':
        return 'border-l-4 border-l-destructive';
      case 'high':
        return 'border-l-4 border-l-destructive';
      case 'medium':
        return 'border-l-4 border-l-warning';
      default:
        return 'border-l-4 border-l-muted';
    }
  };

  return (
    <Card className={`hover:shadow-float transition-shadow duration-200 ${getCardBorderClass()}`}>
      <CardContent className="p-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 mt-0.5">
            {getIcon()}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
              <div className="flex flex-wrap items-center gap-2 mb-2 sm:mb-0">
                <h4 className="text-sm font-semibold text-foreground capitalize">
                  {alert.type} Alert
                </h4>
                {getSeverityBadge()}
                {getStatusBadge()}
              </div>
              
              <div className="text-xs text-muted-foreground whitespace-nowrap">
                {formatDistanceToNow(alert.timestamp, { addSuffix: true })}
              </div>
            </div>

            {monitorName && (
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-sm font-medium text-foreground">{monitorName}</span>
                {monitorUrl && (
                  <a
                    href={monitorUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80 transition-colors"
                  >
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            )}

            <p className="text-sm text-muted-foreground mb-3">
              {alert.details}
            </p>

            <div className="flex flex-col sm:flex-row gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onViewDetails?.(alert)}
                className="w-full sm:w-auto"
              >
                View Details
              </Button>
              
              {alert.status === 'active' && onResolve && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onResolve(alert)}
                  className="w-full sm:w-auto"
                >
                  Mark as Resolved
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};