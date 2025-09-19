import React, { createContext, useContext, useState, useEffect } from 'react'
import { mockGrants } from '../data/mockData'

const GrantContext = createContext()

export function GrantProvider({ children }) {
  const [grants, setGrants] = useState(mockGrants)
  const [filteredGrants, setFilteredGrants] = useState(mockGrants)
  const [loading, setLoading] = useState(false)

  const filterGrants = (criteria) => {
    let filtered = grants

    if (criteria.industry) {
      filtered = filtered.filter(grant => 
        grant.categories.some(cat => 
          cat.toLowerCase().includes(criteria.industry.toLowerCase())
        )
      )
    }

    if (criteria.location) {
      filtered = filtered.filter(grant => 
        grant.location.toLowerCase().includes(criteria.location.toLowerCase())
      )
    }

    if (criteria.minGrantSize > 0) {
      filtered = filtered.filter(grant => grant.amount >= criteria.minGrantSize)
    }

    if (criteria.maxGrantSize < 100000) {
      filtered = filtered.filter(grant => grant.amount <= criteria.maxGrantSize)
    }

    setFilteredGrants(filtered)
  }

  const getGrantById = (id) => {
    return grants.find(grant => grant.grantId === id)
  }

  return (
    <GrantContext.Provider value={{
      grants: filteredGrants,
      allGrants: grants,
      loading,
      filterGrants,
      getGrantById
    }}>
      {children}
    </GrantContext.Provider>
  )
}

export function useGrants() {
  const context = useContext(GrantContext)
  if (!context) {
    throw new Error('useGrants must be used within a GrantProvider')
  }
  return context
}