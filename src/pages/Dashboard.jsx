import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Plus, Search, Filter, Calendar, CheckSquare } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { useGrants } from '../context/GrantContext'
import GrantCard from '../components/GrantCard'
import AlertFilter from '../components/AlertFilter'
import EligibilityChecker from '../components/EligibilityChecker'

export default function Dashboard() {
  const navigate = useNavigate()
  const { state } = useUser()
  const { grants, filterGrants } = useGrants()
  const [searchTerm, setSearchTerm] = useState('')
  const [showEligibilityChecker, setShowEligibilityChecker] = useState(false)
  const [selectedGrant, setSelectedGrant] = useState(null)

  useEffect(() => {
    // If user hasn't set up criteria, redirect to onboarding
    if (!state.criteria.industry && !state.criteria.location) {
      navigate('/onboarding')
    }
  }, [state.criteria, navigate])

  useEffect(() => {
    // Apply initial filtering based on user criteria
    if (state.criteria) {
      filterGrants(state.criteria)
    }
  }, [state.criteria, filterGrants])

  const handleSearch = (value) => {
    setSearchTerm(value)
    // Filter grants based on search term
    // This would be implemented with the filterGrants function
  }

  const handleQuickCheck = (grant) => {
    setSelectedGrant(grant)
    setShowEligibilityChecker(true)
  }

  const upcomingDeadlines = grants
    .filter(grant => {
      const deadline = new Date(grant.deadline)
      const now = new Date()
      const daysDiff = (deadline - now) / (1000 * 60 * 60 * 24)
      return daysDiff <= 7 && daysDiff > 0
    })
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))

  return (
    <div className="max-w-6xl mx-auto px-5 py-6">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          Welcome back! 👋
        </h1>
        <p className="text-gray-600">
          Here are your personalized grant opportunities
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-app-surface rounded-lg p-4 shadow-card">
          <div className="text-2xl font-bold text-app-primary">{grants.length}</div>
          <div className="text-sm text-gray-600">Available Grants</div>
        </div>
        <div className="bg-app-surface rounded-lg p-4 shadow-card">
          <div className="text-2xl font-bold text-green-600">{state.savedGrants.length}</div>
          <div className="text-sm text-gray-600">Saved Grants</div>
        </div>
        <div className="bg-app-surface rounded-lg p-4 shadow-card">
          <div className="text-2xl font-bold text-orange-600">{upcomingDeadlines.length}</div>
          <div className="text-sm text-gray-600">Urgent Deadlines</div>
        </div>
        <div className="bg-app-surface rounded-lg p-4 shadow-card">
          <div className="text-2xl font-bold text-purple-600">2</div>
          <div className="text-sm text-gray-600">Active Alerts</div>
        </div>
      </div>

      {/* Urgent Deadlines */}
      {upcomingDeadlines.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Calendar className="w-5 h-5 text-red-600" />
            <h2 className="text-lg font-semibold text-gray-900">Urgent Deadlines</h2>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            {upcomingDeadlines.slice(0, 3).map(grant => (
              <div key={grant.grantId} className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-red-900">{grant.title}</p>
                  <p className="text-sm text-red-700">Deadline: {grant.deadline}</p>
                </div>
                <Link
                  to={`/grant/${grant.grantId}`}
                  className="text-red-600 hover:text-red-800 text-sm font-medium"
                >
                  View
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search grants..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
          />
        </div>
        <AlertFilter variant="rangeSlider" />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Link
          to="/settings"
          className="bg-app-surface rounded-lg p-4 shadow-card hover:shadow-lg transition-shadow border border-gray-200"
        >
          <div className="flex items-center space-x-3">
            <div className="bg-app-primary/10 p-2 rounded-md">
              <Plus className="w-5 h-5 text-app-primary" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Update Criteria</h3>
              <p className="text-sm text-gray-600">Refine your grant preferences</p>
            </div>
          </div>
        </Link>

        <button
          onClick={() => setShowEligibilityChecker(true)}
          className="bg-app-surface rounded-lg p-4 shadow-card hover:shadow-lg transition-shadow border border-gray-200 text-left"
        >
          <div className="flex items-center space-x-3">
            <div className="bg-green-100 p-2 rounded-md">
              <CheckSquare className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Quick Eligibility</h3>
              <p className="text-sm text-gray-600">Check if you qualify</p>
            </div>
          </div>
        </button>

        <Link
          to="/settings"
          className="bg-app-surface rounded-lg p-4 shadow-card hover:shadow-lg transition-shadow border border-gray-200"
        >
          <div className="flex items-center space-x-3">
            <div className="bg-purple-100 p-2 rounded-md">
              <Calendar className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Document Prep</h3>
              <p className="text-sm text-gray-600">Get your papers ready</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Grant Cards */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Recommended Grants ({grants.length})
        </h2>
        {grants.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">No grants match your current criteria</p>
            <Link
              to="/settings"
              className="inline-flex items-center px-4 py-2 bg-app-primary text-white rounded-md hover:bg-app-primary/90"
            >
              Update Your Criteria
            </Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {grants.map(grant => (
              <GrantCard key={grant.grantId} grant={grant} />
            ))}
          </div>
        )}
      </div>

      {/* Eligibility Checker Modal */}
      <EligibilityChecker
        grant={selectedGrant}
        variant="modal"
        isOpen={showEligibilityChecker}
        onClose={() => {
          setShowEligibilityChecker(false)
          setSelectedGrant(null)
        }}
      />
    </div>
  )
}