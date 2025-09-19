import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Settings, Search, Bell } from 'lucide-react'

export default function MobileNavigation() {
  const location = useLocation()

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/search', icon: Search, label: 'Search' },
    { path: '/alerts', icon: Bell, label: 'Alerts' },
    { path: '/settings', icon: Settings, label: 'Settings' }
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-app-surface border-t border-gray-200 md:hidden">
      <div className="flex">
        {navItems.map(({ path, icon: Icon, label }) => (
          <Link
            key={path}
            to={path}
            className={`flex-1 flex flex-col items-center py-2 px-1 ${
              location.pathname === path 
                ? 'text-app-primary' 
                : 'text-gray-500 hover:text-app-primary'
            }`}
          >
            <Icon className="w-5 h-5 mb-1" />
            <span className="text-xs">{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}