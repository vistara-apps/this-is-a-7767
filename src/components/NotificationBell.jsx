import React, { useState } from 'react'
import { Bell } from 'lucide-react'
import { useUser } from '../context/UserContext'

export default function NotificationBell({ withBadge = true }) {
  const [showNotifications, setShowNotifications] = useState(false)
  const { state } = useUser()
  
  const notificationCount = state.reminders.length + 2 // Mock active alerts

  return (
    <div className="relative">
      <button 
        onClick={() => setShowNotifications(!showNotifications)}
        className="relative p-2 rounded-md hover:bg-gray-100 transition-colors duration-200"
      >
        <Bell className="w-5 h-5 text-gray-600" />
        {withBadge && notificationCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {notificationCount > 9 ? '9+' : notificationCount}
          </span>
        )}
      </button>

      {showNotifications && (
        <div className="absolute right-0 top-12 w-80 bg-app-surface rounded-lg shadow-card border border-gray-200 z-50">
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900">Notifications</h3>
          </div>
          <div className="max-h-96 overflow-y-auto">
            <div className="p-4 border-b border-gray-100 hover:bg-gray-50">
              <div className="flex items-center space-x-2 mb-1">
                <div className="w-2 h-2 bg-app-accent rounded-full"></div>
                <span className="text-sm font-medium text-gray-900">New Grant Alert</span>
              </div>
              <p className="text-sm text-gray-600">Small Business Innovation Grant deadline approaching</p>
              <span className="text-xs text-gray-500">2 hours ago</span>
            </div>
            <div className="p-4 border-b border-gray-100 hover:bg-gray-50">
              <div className="flex items-center space-x-2 mb-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-900">Reminder</span>
              </div>
              <p className="text-sm text-gray-600">Women-Owned Business Fund application due in 3 days</p>
              <span className="text-xs text-gray-500">1 day ago</span>
            </div>
            {notificationCount === 0 && (
              <div className="p-4 text-center text-gray-500">
                <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No new notifications</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}