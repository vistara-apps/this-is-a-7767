import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Bell, User, Search } from 'lucide-react'
import { useUser } from '../context/UserContext'
import NotificationBell from './NotificationBell'

export default function Header() {
  const location = useLocation()
  const { state } = useUser()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-app-surface border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-xl font-bold text-app-primary">
            GrantLoom
          </Link>
        </div>

        <div className="hidden md:flex items-center space-x-6">
          <Link 
            to="/" 
            className={`text-sm font-medium ${
              location.pathname === '/' ? 'text-app-primary' : 'text-gray-600 hover:text-app-primary'
            }`}
          >
            Dashboard
          </Link>
          <Link 
            to="/settings" 
            className={`text-sm font-medium ${
              location.pathname === '/settings' ? 'text-app-primary' : 'text-gray-600 hover:text-app-primary'
            }`}
          >
            Settings
          </Link>
        </div>

        <div className="flex items-center space-x-3">
          <NotificationBell />
          <button className="p-2 rounded-md hover:bg-gray-100">
            <User className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    </header>
  )
}