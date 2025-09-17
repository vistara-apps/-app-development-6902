import React, { useState } from 'react'
import { Users, Plus, Mail, Crown, Shield, User, MoreVertical } from 'lucide-react'

const Teams = () => {
  const [activeDropdown, setActiveDropdown] = useState(null)
  const [showInviteForm, setShowInviteForm] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')

  // Mock team data
  const team = {
    teamId: '1',
    name: 'Development Team',
    createdAt: new Date('2024-01-01')
  }

  const teamMembers = [
    {
      userId: '1',
      email: 'john@example.com',
      name: 'John Doe',
      role: 'owner',
      joinedAt: new Date('2024-01-01'),
      status: 'active'
    },
    {
      userId: '2',
      email: 'sarah@example.com',
      name: 'Sarah Smith',
      role: 'admin',
      joinedAt: new Date('2024-01-15'),
      status: 'active'
    },
    {
      userId: '3',
      email: 'mike@example.com',
      name: 'Mike Johnson',
      role: 'member',
      joinedAt: new Date('2024-02-01'),
      status: 'pending'
    }
  ]

  const getRoleIcon = (role) => {
    switch (role) {
      case 'owner':
        return <Crown className="w-4 h-4 text-yellow-400" />
      case 'admin':
        return <Shield className="w-4 h-4 text-blue-400" />
      default:
        return <User className="w-4 h-4 text-muted-foreground" />
    }
  }

  const getRoleBadge = (role) => {
    const baseClasses = "px-2 py-1 rounded-full text-xs font-medium"
    switch (role) {
      case 'owner':
        return `${baseClasses} bg-yellow-500/20 text-yellow-400`
      case 'admin':
        return `${baseClasses} bg-blue-500/20 text-blue-400`
      default:
        return `${baseClasses} bg-gray-500/20 text-gray-400`
    }
  }

  const getStatusBadge = (status) => {
    const baseClasses = "px-2 py-1 rounded-full text-xs font-medium"
    switch (status) {
      case 'active':
        return `${baseClasses} bg-green-500/20 text-green-400`
      case 'pending':
        return `${baseClasses} bg-yellow-500/20 text-yellow-400`
      default:
        return `${baseClasses} bg-gray-500/20 text-gray-400`
    }
  }

  const handleInviteMember = (e) => {
    e.preventDefault()
    if (inviteEmail) {
      // In a real app, this would send an API request
      console.log('Inviting member:', inviteEmail)
      setInviteEmail('')
      setShowInviteForm(false)
    }
  }

  const handleRemoveMember = (userId) => {
    if (window.confirm('Are you sure you want to remove this team member?')) {
      // In a real app, this would send an API request
      console.log('Removing member:', userId)
    }
    setActiveDropdown(null)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Team Management</h1>
          <p className="text-muted-foreground mt-1">
            Collaborate with your team on website monitoring
          </p>
        </div>
        <button
          onClick={() => setShowInviteForm(true)}
          className="mt-4 sm:mt-0 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/80 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Invite Member</span>
        </button>
      </div>

      {/* Team Info */}
      <div className="glass-card p-6 rounded-lg">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">{team.name}</h2>
              <p className="text-muted-foreground">{teamMembers.length} members</p>
            </div>
          </div>
        </div>
      </div>

      {/* Invite Form */}
      {showInviteForm && (
        <div className="glass-card p-6 rounded-lg border border-primary/20">
          <h3 className="text-lg font-semibold text-foreground mb-4">Invite Team Member</h3>
          <form onSubmit={handleInviteMember} className="flex gap-4">
            <div className="flex-1">
              <input
                type="email"
                placeholder="Enter email address"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/80 transition-colors"
            >
              Send Invite
            </button>
            <button
              type="button"
              onClick={() => setShowInviteForm(false)}
              className="bg-secondary text-secondary-foreground px-6 py-2 rounded-lg hover:bg-secondary/80 transition-colors"
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      {/* Team Members */}
      <div className="glass-card rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Team Members</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Member</th>
                <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Role</th>
                <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Joined</th>
                <th className="text-right py-3 px-6 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {teamMembers.map((member) => (
                <tr key={member.userId} className="hover:bg-accent/50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{member.name}</div>
                        <div className="text-sm text-muted-foreground">{member.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      {getRoleIcon(member.role)}
                      <span className={getRoleBadge(member.role)}>
                        {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={getStatusBadge(member.status)}>
                      {member.status.charAt(0).toUpperCase() + member.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-muted-foreground text-sm">
                      {member.joinedAt.toLocaleDateString()}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    {member.role !== 'owner' && (
                      <div className="relative">
                        <button
                          onClick={() => setActiveDropdown(activeDropdown === member.userId ? null : member.userId)}
                          className="text-muted-foreground hover:text-foreground transition-colors p-1"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                        {activeDropdown === member.userId && (
                          <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-lg shadow-lg z-50">
                            <div className="py-1">
                              <button
                                onClick={() => {
                                  // Change role functionality would go here
                                  setActiveDropdown(null)
                                }}
                                className="flex items-center space-x-2 w-full text-left px-4 py-2 text-sm text-popover-foreground hover:bg-accent transition-colors"
                              >
                                <Shield className="w-4 h-4" />
                                <span>Change Role</span>
                              </button>
                              {member.status === 'pending' && (
                                <button
                                  onClick={() => {
                                    // Resend invite functionality would go here
                                    setActiveDropdown(null)
                                  }}
                                  className="flex items-center space-x-2 w-full text-left px-4 py-2 text-sm text-popover-foreground hover:bg-accent transition-colors"
                                >
                                  <Mail className="w-4 h-4" />
                                  <span>Resend Invite</span>
                                </button>
                              )}
                              <button
                                onClick={() => handleRemoveMember(member.userId)}
                                className="flex items-center space-x-2 w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-accent transition-colors"
                              >
                                <Users className="w-4 h-4" />
                                <span>Remove</span>
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Team Permissions */}
      <div className="glass-card p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-foreground mb-4">Role Permissions</h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <Crown className="w-5 h-5 text-yellow-400 mt-0.5" />
            <div>
              <h4 className="font-medium text-foreground">Owner</h4>
              <p className="text-sm text-muted-foreground">
                Full access to all features, team management, billing, and account settings
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Shield className="w-5 h-5 text-blue-400 mt-0.5" />
            <div>
              <h4 className="font-medium text-foreground">Admin</h4>
              <p className="text-sm text-muted-foreground">
                Can manage monitors, alerts, and invite team members
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <User className="w-5 h-5 text-muted-foreground mt-0.5" />
            <div>
              <h4 className="font-medium text-foreground">Member</h4>
              <p className="text-sm text-muted-foreground">
                Can view monitors and alerts, receive notifications
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Teams