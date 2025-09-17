import React from 'react';
import { Monitor } from '@/types';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Globe, Clock, Zap, Settings, TrendingUp } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface MonitorCardProps {
  monitor: Monitor;
  variant?: 'active' | 'warning' | 'down';
  onViewDetails?: (monitor: Monitor) => void;
  onEdit?: (monitor: Monitor) => void;
}

export const MonitorCard: React.FC<MonitorCardProps> = ({ 
  monitor, 
  variant = 'active',
  onViewDetails,
  onEdit 
}) => {
  const getStatusBadge = () => {
    switch (monitor.status) {
      case 'up':
        return <Badge variant="success">Online</Badge>;
      case 'down':
        return <Badge variant="destructive">Offline</Badge>;
      case 'paused':
        return <Badge variant="secondary">Paused</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getCardBorderClass = () => {
    switch (monitor.status) {
      case 'down':
        return 'border-l-4 border-l-destructive';
      case 'up':
        return 'border-l-4 border-l-success';
      default:
        return '';
    }
  };

  return (
    <Card className={`hover:shadow-float transition-shadow duration-200 ${getCardBorderClass()}`}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-2">
              <Globe className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              <h3 className="text-lg font-semibold text-foreground truncate">
                {monitor.name}
              </h3>
              {getStatusBadge()}
            </div>
            <p className="text-sm text-muted-foreground truncate">
              {monitor.url}
            </p>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit?.(monitor)}
            className="flex-shrink-0 ml-2"
          >
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <TrendingUp className="h-4 w-4 text-success mr-1" />
              <span className="text-sm font-medium text-foreground">
                {monitor.uptime?.toFixed(1) || '0.0'}%
              </span>
            </div>
            <p className="text-xs text-muted-foreground">Uptime</p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Zap className="h-4 w-4 text-primary mr-1" />
              <span className="text-sm font-medium text-foreground">
                {monitor.responseTime || 0}ms
              </span>
            </div>
            <p className="text-xs text-muted-foreground">Response</p>
          </div>
          
          <div className="text-center col-span-2 sm:col-span-1">
            <div className="flex items-center justify-center mb-1">
              <Clock className="h-4 w-4 text-muted-foreground mr-1" />
              <span className="text-sm font-medium text-foreground">
                {monitor.checkInterval}s
              </span>
            </div>
            <p className="text-xs text-muted-foreground">Interval</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
          <p className="text-xs text-muted-foreground">
            Last check: {formatDistanceToNow(monitor.lastCheck, { addSuffix: true })}
          </p>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails?.(monitor)}
            className="w-full sm:w-auto"
          >
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};