import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { format } from 'date-fns'

const PerformanceGraph = ({ data, type = 'line', height = 300 }) => {
  const formatTooltipValue = (value, name) => {
    switch (name) {
      case 'loadTime':
        return [`${value}ms`, 'Response Time']
      case 'uptime':
        return [`${value}%`, 'Uptime']
      case 'errorRate':
        return [`${value.toFixed(2)}%`, 'Error Rate']
      default:
        return [value, name]
    }
  }

  const formatXAxisLabel = (tickItem) => {
    return format(new Date(tickItem), 'HH:mm')
  }

  return (
    <div className="glass-card p-6 rounded-lg">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground">Performance Metrics</h3>
        <p className="text-sm text-muted-foreground">Last 24 hours</p>
      </div>
      
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis 
            dataKey="timestamp" 
            tickFormatter={formatXAxisLabel}
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
          />
          <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
              color: 'hsl(var(--foreground))'
            }}
            formatter={formatTooltipValue}
            labelFormatter={(label) => format(new Date(label), 'MMM dd, HH:mm')}
          />
          <Line 
            type="monotone" 
            dataKey="loadTime" 
            stroke="#3b82f6" 
            strokeWidth={2}
            dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2 }}
          />
          <Line 
            type="monotone" 
            dataKey="errorRate" 
            stroke="#ef4444" 
            strokeWidth={2}
            dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default PerformanceGraph