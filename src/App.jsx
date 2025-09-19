import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { GrantProvider } from './context/GrantContext'
import { UserProvider } from './context/UserContext'
import Dashboard from './pages/Dashboard'
import Onboarding from './pages/Onboarding'
import GrantDetails from './pages/GrantDetails'
import Settings from './pages/Settings'
import Layout from './components/Layout'

function App() {
  return (
    <UserProvider>
      <GrantProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/grant/:id" element={<GrantDetails />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </GrantProvider>
    </UserProvider>
  )
}

export default App