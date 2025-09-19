import React from 'react'
import { useLocation } from 'react-router-dom'
import Header from './Header'
import MobileNavigation from './MobileNavigation'

export default function Layout({ children }) {
  const location = useLocation()
  const isOnboarding = location.pathname === '/onboarding'

  return (
    <div className="min-h-screen bg-app-bg">
      {!isOnboarding && <Header />}
      <main className={`${!isOnboarding ? 'pt-16 pb-20' : ''} min-h-screen`}>
        {children}
      </main>
      {!isOnboarding && <MobileNavigation />}
    </div>
  )
}