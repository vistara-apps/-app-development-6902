import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Monitor, Plus, Bell, Settings, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useAppContext } from '@/contexts/AppContext';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { state } = useAppContext();
  const location = useLocation();
  
  const activeAlerts = state.alerts.filter(alert => alert.status === 'active');
  
  const navigation = [
    { name: 'Dashboard', href: '/', icon: Monitor },
    { name: 'Monitors', href: '/monitors', icon: Monitor },
    { name: 'Alerts', href: '/alerts', icon: Bell },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <header className="bg-surface border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
              <Monitor className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-lg text-foreground">Zenith Uptime</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:text-foreground hover:bg-accent/10'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.name}</span>
                  {item.name === 'Alerts' && activeAlerts.length > 0 && (
                    <Badge variant="destructive" size="sm">
                      {activeAlerts.length}
                    </Badge>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <Button size="sm" className="flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Add Monitor</span>
            </Button>
            
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Badge variant="success" size="sm">Pro Plan</Badge>
              <span>{state.user?.email}</span>
            </div>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4">
            <nav className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted-foreground hover:text-foreground hover:bg-accent/10'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <div className="flex items-center space-x-2">
                      <Icon className="h-4 w-4" />
                      <span>{item.name}</span>
                    </div>
                    {item.name === 'Alerts' && activeAlerts.length > 0 && (
                      <Badge variant="destructive" size="sm">
                        {activeAlerts.length}
                      </Badge>
                    )}
                  </Link>
                );
              })}
            </nav>
            
            <div className="mt-4 pt-4 border-t border-border">
              <Button size="sm" className="w-full flex items-center justify-center space-x-2 mb-3">
                <Plus className="h-4 w-4" />
                <span>Add Monitor</span>
              </Button>
              
              <div className="text-center text-sm text-muted-foreground">
                <Badge variant="success" size="sm" className="mb-2">Pro Plan</Badge>
                <div>{state.user?.email}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};