import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { User, Monitor, Alert, PerformanceMetric, RemediationSuggestion } from '@/types';

interface AppState {
  user: User | null;
  monitors: Monitor[];
  alerts: Alert[];
  performanceMetrics: PerformanceMetric[];
  remediationSuggestions: RemediationSuggestion[];
  isLoading: boolean;
}

type AppAction = 
  | { type: 'SET_USER'; payload: User }
  | { type: 'SET_MONITORS'; payload: Monitor[] }
  | { type: 'ADD_MONITOR'; payload: Monitor }
  | { type: 'UPDATE_MONITOR'; payload: Monitor }
  | { type: 'DELETE_MONITOR'; payload: string }
  | { type: 'SET_ALERTS'; payload: Alert[] }
  | { type: 'ADD_ALERT'; payload: Alert }
  | { type: 'SET_PERFORMANCE_METRICS'; payload: PerformanceMetric[] }
  | { type: 'ADD_PERFORMANCE_METRIC'; payload: PerformanceMetric }
  | { type: 'SET_REMEDIATION_SUGGESTIONS'; payload: RemediationSuggestion[] }
  | { type: 'ADD_REMEDIATION_SUGGESTION'; payload: RemediationSuggestion }
  | { type: 'SET_LOADING'; payload: boolean };

const initialState: AppState = {
  user: null,
  monitors: [],
  alerts: [],
  performanceMetrics: [],
  remediationSuggestions: [],
  isLoading: false,
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_MONITORS':
      return { ...state, monitors: action.payload };
    case 'ADD_MONITOR':
      return { ...state, monitors: [...state.monitors, action.payload] };
    case 'UPDATE_MONITOR':
      return {
        ...state,
        monitors: state.monitors.map(m => 
          m.monitorId === action.payload.monitorId ? action.payload : m
        ),
      };
    case 'DELETE_MONITOR':
      return {
        ...state,
        monitors: state.monitors.filter(m => m.monitorId !== action.payload),
      };
    case 'SET_ALERTS':
      return { ...state, alerts: action.payload };
    case 'ADD_ALERT':
      return { ...state, alerts: [action.payload, ...state.alerts] };
    case 'SET_PERFORMANCE_METRICS':
      return { ...state, performanceMetrics: action.payload };
    case 'ADD_PERFORMANCE_METRIC':
      return { ...state, performanceMetrics: [...state.performanceMetrics, action.payload] };
    case 'SET_REMEDIATION_SUGGESTIONS':
      return { ...state, remediationSuggestions: action.payload };
    case 'ADD_REMEDIATION_SUGGESTION':
      return { ...state, remediationSuggestions: [...state.remediationSuggestions, action.payload] };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Initialize with demo data
  useEffect(() => {
    const demoUser: User = {
      userId: '1',
      email: 'demo@example.com',
      subscriptionPlan: 'pro',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const demoMonitors: Monitor[] = [
      {
        monitorId: '1',
        userId: '1',
        url: 'https://example.com',
        name: 'Main Website',
        checkInterval: 60,
        status: 'up',
        lastCheck: new Date(),
        responseTime: 245,
        uptime: 99.9,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        monitorId: '2',
        userId: '1',
        url: 'https://api.example.com',
        name: 'API Endpoint',
        checkInterval: 30,
        status: 'up',
        lastCheck: new Date(),
        responseTime: 189,
        uptime: 99.8,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        monitorId: '3',
        userId: '1',
        url: 'https://staging.example.com',
        name: 'Staging Environment',
        checkInterval: 120,
        status: 'down',
        lastCheck: new Date(Date.now() - 5 * 60 * 1000),
        responseTime: 0,
        uptime: 95.2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    const demoAlerts: Alert[] = [
      {
        alertId: '1',
        monitorId: '3',
        timestamp: new Date(Date.now() - 5 * 60 * 1000),
        type: 'down',
        status: 'active',
        details: 'Connection timeout after 30 seconds',
        severity: 'critical',
      },
      {
        alertId: '2',
        monitorId: '1',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        type: 'slow',
        status: 'resolved',
        details: 'Response time exceeded 500ms threshold',
        severity: 'medium',
      },
    ];

    dispatch({ type: 'SET_USER', payload: demoUser });
    dispatch({ type: 'SET_MONITORS', payload: demoMonitors });
    dispatch({ type: 'SET_ALERTS', payload: demoAlerts });
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};