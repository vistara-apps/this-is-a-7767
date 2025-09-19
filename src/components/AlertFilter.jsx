import React, { useState } from 'react'
import { Filter, X } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { useGrants } from '../context/GrantContext'

export default function AlertFilter({ variant = 'multiSelect' }) {
  const [isOpen, setIsOpen] = useState(false)
  const { state, dispatch } = useUser()
  const { filterGrants } = useGrants()

  const handleCriteriaChange = (field, value) => {
    const newCriteria = { ...state.criteria, [field]: value }
    dispatch({ type: 'UPDATE_CRITERIA', payload: { [field]: value } })
    filterGrants(newCriteria)
  }

  const industries = [
    'Technology', 'Healthcare', 'Manufacturing', 'Retail', 'Agriculture',
    'Construction', 'Education', 'Finance', 'Energy', 'Transportation'
  ]

  const locations = [
    'California', 'New York', 'Texas', 'Florida', 'Illinois',
    'Pennsylvania', 'Ohio', 'Michigan', 'Georgia', 'North Carolina'
  ]

  const demographics = [
    'Women-Owned', 'Minority-Owned', 'Veteran-Owned', 'LGBTQ-Owned', 'Rural Business'
  ]

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 bg-app-surface border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
      >
        <Filter className="w-4 h-4" />
        <span className="text-sm font-medium">Filters</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-12 w-80 bg-app-surface rounded-lg shadow-card border border-gray-200 z-50 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Filter Grants</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-gray-100 rounded-md"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Industry
              </label>
              <select
                value={state.criteria.industry}
                onChange={(e) => handleCriteriaChange('industry', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
              >
                <option value="">All Industries</option>
                {industries.map(industry => (
                  <option key={industry} value={industry}>{industry}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <select
                value={state.criteria.location}
                onChange={(e) => handleCriteriaChange('location', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
              >
                <option value="">All Locations</option>
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Demographics
              </label>
              <select
                value={state.criteria.demographics}
                onChange={(e) => handleCriteriaChange('demographics', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
              >
                <option value="">All Businesses</option>
                {demographics.map(demo => (
                  <option key={demo} value={demo}>{demo}</option>
                ))}
              </select>
            </div>

            {variant === 'rangeSlider' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Grant Amount Range
                </label>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Minimum</label>
                    <input
                      type="number"
                      value={state.criteria.minGrantSize}
                      onChange={(e) => handleCriteriaChange('minGrantSize', parseInt(e.target.value) || 0)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Maximum</label>
                    <input
                      type="number"
                      value={state.criteria.maxGrantSize}
                      onChange={(e) => handleCriteriaChange('maxGrantSize', parseInt(e.target.value) || 100000)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
                      placeholder="100000"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="flex space-x-3">
              <button
                onClick={() => {
                  const resetCriteria = {
                    industry: '',
                    location: '',
                    demographics: '',
                    minGrantSize: 0,
                    maxGrantSize: 100000
                  }
                  dispatch({ type: 'UPDATE_CRITERIA', payload: resetCriteria })
                  filterGrants(resetCriteria)
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm"
              >
                Reset
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="flex-1 px-4 py-2 bg-app-primary text-white rounded-md hover:bg-app-primary/90 transition-colors text-sm"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}