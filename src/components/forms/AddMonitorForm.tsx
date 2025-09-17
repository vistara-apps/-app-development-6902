import React, { useState } from 'react';
import { Monitor } from '@/types';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Plus, X } from 'lucide-react';

interface AddMonitorFormProps {
  onSubmit: (monitor: Omit<Monitor, 'monitorId' | 'userId' | 'createdAt' | 'updatedAt'>) => void;
  onCancel?: () => void;
  isVisible?: boolean;
}

export const AddMonitorForm: React.FC<AddMonitorFormProps> = ({ 
  onSubmit, 
  onCancel,
  isVisible = true 
}) => {
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    checkInterval: 60,
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const checkIntervalOptions = [
    { value: '30', label: '30 seconds' },
    { value: '60', label: '1 minute' },
    { value: '300', label: '5 minutes' },
    { value: '600', label: '10 minutes' },
    { value: '1800', label: '30 minutes' },
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Monitor name is required';
    }
    
    if (!formData.url.trim()) {
      newErrors.url = 'URL is required';
    } else if (!/^https?:\/\/.+\..+/.test(formData.url)) {
      newErrors.url = 'Please enter a valid URL (including http:// or https://)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const newMonitor = {
        name: formData.name.trim(),
        url: formData.url.trim(),
        checkInterval: formData.checkInterval,
        status: 'up' as const,
        lastCheck: new Date(),
        responseTime: 0,
        uptime: 100,
      };
      
      await onSubmit(newMonitor);
      
      // Reset form
      setFormData({
        name: '',
        url: '',
        checkInterval: 60,
      });
      setErrors({});
    } catch (error) {
      console.error('Error creating monitor:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  if (!isVisible) {
    return null;
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Plus className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Add New Monitor</h2>
          </div>
          {onCancel && (
            <Button variant="ghost" size="sm" onClick={onCancel}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Monitor Name"
            placeholder="e.g., Main Website"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            error={errors.name}
            required
          />

          <Input
            label="Website URL"
            type="url"
            placeholder="https://example.com"
            value={formData.url}
            onChange={(e) => handleChange('url', e.target.value)}
            error={errors.url}
            required
          />

          <Select
            label="Check Interval"
            options={checkIntervalOptions}
            value={formData.checkInterval.toString()}
            onChange={(e) => handleChange('checkInterval', parseInt(e.target.value))}
          />

          <div className="flex flex-col sm:flex-row gap-2 pt-4">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:flex-1"
            >
              {isSubmitting ? 'Creating...' : 'Create Monitor'}
            </Button>
            
            {onCancel && (
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                className="w-full sm:w-auto"
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
};