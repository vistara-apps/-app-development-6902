import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { 
  User, 
  Bell, 
  CreditCard, 
  Settings as SettingsIcon,
  Mail,
  Smartphone,
  Clock,
  Shield,
  Zap
} from 'lucide-react';

export const Settings: React.FC = () => {
  const { state } = useAppContext();
  const [activeTab, setActiveTab] = useState('profile');
  
  const [profileSettings, setProfileSettings] = useState({
    email: state.user?.email || '',
    name: 'Demo User',
    timezone: 'UTC',
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailAlerts: true,
    smsAlerts: false,
    slackIntegration: false,
    alertFrequency: 'immediate',
  });

  const [billingSettings] = useState({
    plan: state.user?.subscriptionPlan || 'pro',
    nextBilling: '2024-02-15',
    paymentMethod: '**** **** **** 4242',
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'advanced', label: 'Advanced', icon: SettingsIcon },
  ];

  const timezoneOptions = [
    { value: 'UTC', label: 'UTC' },
    { value: 'America/New_York', label: 'Eastern Time' },
    { value: 'America/Los_Angeles', label: 'Pacific Time' },
    { value: 'Europe/London', label: 'London' },
    { value: 'Europe/Paris', label: 'Paris' },
    { value: 'Asia/Tokyo', label: 'Tokyo' },
  ];

  const alertFrequencyOptions = [
    { value: 'immediate', label: 'Immediate' },
    { value: 'every-5min', label: 'Every 5 minutes' },
    { value: 'every-15min', label: 'Every 15 minutes' },
    { value: 'hourly', label: 'Hourly' },
  ];

  const handleSaveProfile = () => {
    console.log('Saving profile settings:', profileSettings);
    // Implement save functionality
  };

  const handleSaveNotifications = () => {
    console.log('Saving notification settings:', notificationSettings);
    // Implement save functionality
  };

  const getPlanBadge = (plan: string) => {
    switch (plan) {
      case 'free':
        return <Badge variant="secondary">Free</Badge>;
      case 'pro':
        return <Badge variant="success">Pro</Badge>;
      case 'team':
        return <Badge variant="primary">Team</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Profile Information</h3>
              <div className="space-y-4">
                <Input
                  label="Full Name"
                  value={profileSettings.name}
                  onChange={(e) => setProfileSettings(prev => ({ ...prev, name: e.target.value }))}
                />
                
                <Input
                  label="Email Address"
                  type="email"
                  value={profileSettings.email}
                  onChange={(e) => setProfileSettings(prev => ({ ...prev, email: e.target.value }))}
                />
                
                <Select
                  label="Timezone"
                  options={timezoneOptions}
                  value={profileSettings.timezone}
                  onChange={(e) => setProfileSettings(prev => ({ ...prev, timezone: e.target.value }))}
                />
              </div>
            </div>
            
            <div className="flex justify-end">
              <Button onClick={handleSaveProfile}>
                Save Changes
              </Button>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Alert Preferences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <div>
                      <div className="font-medium text-foreground">Email Alerts</div>
                      <div className="text-sm text-muted-foreground">Receive alerts via email</div>
                    </div>
                  </div>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notificationSettings.emailAlerts}
                      onChange={(e) => setNotificationSettings(prev => ({ 
                        ...prev, 
                        emailAlerts: e.target.checked 
                      }))}
                      className="sr-only"
                    />
                    <div className={`w-11 h-6 rounded-full transition-colors ${
                      notificationSettings.emailAlerts ? 'bg-primary' : 'bg-muted'
                    }`}>
                      <div className={`w-4 h-4 bg-white rounded-full transition-transform transform ${
                        notificationSettings.emailAlerts ? 'translate-x-6' : 'translate-x-1'
                      } mt-1`} />
                    </div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Smartphone className="h-5 w-5 text-primary" />
                    <div>
                      <div className="font-medium text-foreground">SMS Alerts</div>
                      <div className="text-sm text-muted-foreground">Receive alerts via SMS</div>
                    </div>
                  </div>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notificationSettings.smsAlerts}
                      onChange={(e) => setNotificationSettings(prev => ({ 
                        ...prev, 
                        smsAlerts: e.target.checked 
                      }))}
                      className="sr-only"
                    />
                    <div className={`w-11 h-6 rounded-full transition-colors ${
                      notificationSettings.smsAlerts ? 'bg-primary' : 'bg-muted'
                    }`}>
                      <div className={`w-4 h-4 bg-white rounded-full transition-transform transform ${
                        notificationSettings.smsAlerts ? 'translate-x-6' : 'translate-x-1'
                      } mt-1`} />
                    </div>
                  </label>
                </div>

                <Select
                  label="Alert Frequency"
                  options={alertFrequencyOptions}
                  value={notificationSettings.alertFrequency}
                  onChange={(e) => setNotificationSettings(prev => ({ 
                    ...prev, 
                    alertFrequency: e.target.value 
                  }))}
                />
              </div>
            </div>
            
            <div className="flex justify-end">
              <Button onClick={handleSaveNotifications}>
                Save Preferences
              </Button>
            </div>
          </div>
        );

      case 'billing':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Current Plan</h3>
              <Card className="border-l-4 border-l-success">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <Zap className="h-6 w-6 text-success" />
                      <div>
                        <div className="text-xl font-semibold text-foreground">
                          Pro Plan
                        </div>
                        <div className="text-muted-foreground">
                          $19/month - 5 websites, advanced alerts
                        </div>
                      </div>
                    </div>
                    {getPlanBadge(billingSettings.plan)}
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Next billing date:</span>
                      <div className="font-medium text-foreground">{billingSettings.nextBilling}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Payment method:</span>
                      <div className="font-medium text-foreground">{billingSettings.paymentMethod}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Plan Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-foreground">5</div>
                    <div className="text-sm text-muted-foreground">Monitors</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-foreground">30s</div>
                    <div className="text-sm text-muted-foreground">Min Interval</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-success">✓</div>
                    <div className="text-sm text-muted-foreground">AI Suggestions</div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline">
                Change Plan
              </Button>
              <Button variant="outline">
                Update Payment Method
              </Button>
              <Button variant="outline">
                Download Invoices
              </Button>
            </div>
          </div>
        );

      case 'advanced':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Advanced Settings</h3>
              <div className="space-y-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <Shield className="h-5 w-5 text-primary" />
                      <div>
                        <div className="font-medium text-foreground">API Access</div>
                        <div className="text-sm text-muted-foreground">
                          Manage API keys and webhook endpoints
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Manage API Keys
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <Clock className="h-5 w-5 text-primary" />
                      <div>
                        <div className="font-medium text-foreground">Data Retention</div>
                        <div className="text-sm text-muted-foreground">
                          Configure how long to keep monitoring data
                        </div>
                      </div>
                    </div>
                    <Select
                      options={[
                        { value: '30', label: '30 days' },
                        { value: '90', label: '90 days' },
                        { value: '365', label: '1 year' },
                        { value: 'forever', label: 'Forever' },
                      ]}
                      value="90"
                    />
                  </CardContent>
                </Card>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4 text-destructive">
                Danger Zone
              </h3>
              <Card className="border-destructive">
                <CardContent className="p-4">
                  <div className="mb-3">
                    <div className="font-medium text-foreground">Delete Account</div>
                    <div className="text-sm text-muted-foreground">
                      Permanently delete your account and all data. This cannot be undone.
                    </div>
                  </div>
                  <Button variant="outline" className="text-destructive border-destructive hover:bg-destructive hover:text-white">
                    Delete Account
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account preferences and monitoring configuration
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="p-0">
              <nav className="space-y-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition-colors ${
                        activeTab === tab.id
                          ? 'bg-primary/10 text-primary border-r-2 border-primary'
                          : 'text-muted-foreground hover:text-foreground hover:bg-accent/10'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <Card>
            <CardContent className="p-6">
              {renderTabContent()}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};