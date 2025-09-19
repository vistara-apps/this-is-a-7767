import React, { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, MapPin, DollarSign, ExternalLink, Bookmark, BookmarkCheck, Bell, CheckSquare } from 'lucide-react'
import { useGrants } from '../context/GrantContext'
import { useUser } from '../context/UserContext'
import EligibilityChecker from '../components/EligibilityChecker'
import { format } from 'date-fns'

export default function GrantDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getGrantById } = useGrants()
  const { state, dispatch } = useUser()
  const [showEligibilityChecker, setShowEligibilityChecker] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  const grant = getGrantById(id)
  
  if (!grant) {
    return (
      <div className="max-w-4xl mx-auto px-5 py-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Grant Not Found</h1>
        <p className="text-gray-600 mb-6">The grant you're looking for doesn't exist.</p>
        <Link to="/" className="text-app-primary hover:underline">
          Return to Dashboard
        </Link>
      </div>
    )
  }

  const isSaved = state.savedGrants.includes(grant.grantId)
  const deadlineDate = new Date(grant.deadline)
  const isUrgent = (deadlineDate - new Date()) < (7 * 24 * 60 * 60 * 1000)

  const handleSave = () => {
    if (isSaved) {
      dispatch({ type: 'UNSAVE_GRANT', payload: grant.grantId })
    } else {
      dispatch({ type: 'SAVE_GRANT', payload: grant.grantId })
    }
  }

  const handleSetReminder = () => {
    const reminder = {
      id: `reminder-${grant.grantId}-${Date.now()}`,
      grantId: grant.grantId,
      reminderDate: new Date(deadlineDate.getTime() - (3 * 24 * 60 * 60 * 1000)), // 3 days before
      message: `Application deadline approaching for ${grant.title}`
    }
    dispatch({ type: 'ADD_REMINDER', payload: reminder })
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'eligibility', label: 'Eligibility' },
    { id: 'application', label: 'Application Process' }
  ]

  return (
    <div className="max-w-4xl mx-auto px-5 py-6">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 rounded-md hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Grant Details</h1>
      </div>

      {/* Grant Header */}
      <div className="bg-app-surface rounded-lg shadow-card border border-gray-200 p-6 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-3">
              <span className="inline-flex px-2 py-1 text-xs font-medium bg-app-accent/10 text-app-accent rounded-md">
                {grant.status}
              </span>
              {isUrgent && (
                <span className="inline-flex px-2 py-1 text-xs font-medium bg-red-100 text-red-700 rounded-md">
                  Urgent Deadline
                </span>
              )}
            </div>
            
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{grant.title}</h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <DollarSign className="w-4 h-4" />
                <span>${grant.amount.toLocaleString()}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{grant.location}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Calendar className="w-4 h-4" />
                <span className={isUrgent ? 'text-red-600 font-medium' : 'text-gray-600'}>
                  {format(deadlineDate, 'MMM d, yyyy')}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {grant.categories.map((category, index) => (
                <span
                  key={index}
                  className="inline-flex px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-md"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
            <button
              onClick={handleSave}
              className={`flex items-center justify-center space-x-2 px-4 py-2 border rounded-md transition-colors ${
                isSaved 
                  ? 'border-app-accent text-app-accent bg-app-accent/10' 
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              onClick={handleSetReminder}
              className="flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              <Bell className="w-4 h-4" />
              <span>Set Reminder</span>
            </button>

            <button
              onClick={() => setShowEligibilityChecker(true)}
              className="flex items-center justify-center space-x-2 px-4 py-2 bg-app-primary text-white rounded-md hover:bg-app-primary/90 transition-colors"
            >
              <CheckSquare className="w-4 h-4" />
              <span>Check Eligibility</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-app-primary text-app-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-app-surface rounded-lg shadow-card border border-gray-200 p-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed">{grant.description}</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Grant Details</h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Amount</dt>
                  <dd className="text-lg font-semibold text-gray-900">${grant.amount.toLocaleString()}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Deadline</dt>
                  <dd className="text-lg font-semibold text-gray-900">{format(deadlineDate, 'MMMM d, yyyy')}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Location</dt>
                  <dd className="text-lg text-gray-900">{grant.location}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Source</dt>
                  <dd className="text-lg text-gray-900">{grant.source}</dd>
                </div>
              </dl>
            </div>

            <div>
              <a
                href={grant.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-app-primary hover:text-app-primary/80"
              >
                <span>View Official Grant Page</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

        {activeTab === 'eligibility' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Eligibility Requirements</h3>
              <div className="space-y-4">
                {Object.entries(grant.eligibility).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-700 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <span className="text-gray-600">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">Quick Eligibility Check</h4>
              <p className="text-blue-800 text-sm mb-3">
                Use our quick checker to see if you meet the basic requirements for this grant.
              </p>
              <button
                onClick={() => setShowEligibilityChecker(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm"
              >
                Start Quick Check
              </button>
            </div>
          </div>
        )}

        {activeTab === 'application' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Application Process</h3>
              <p className="text-gray-600 mb-4">{grant.applicationProcess}</p>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 mb-3">Typical Required Documents</h4>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-app-primary rounded-full"></div>
                  <span className="text-gray-700">Business Plan</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-app-primary rounded-full"></div>
                  <span className="text-gray-700">Financial Statements</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-app-primary rounded-full"></div>
                  <span className="text-gray-700">Tax Returns</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-app-primary rounded-full"></div>
                  <span className="text-gray-700">Business License</span>
                </li>
              </ul>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-medium text-yellow-900 mb-2">Application Tips</h4>
              <ul className="text-yellow-800 text-sm space-y-1">
                <li>• Start your application early to avoid last-minute rush</li>
                <li>• Review all requirements carefully before submitting</li>
                <li>• Have all required documents ready before beginning</li>
                <li>• Consider working with a grant specialist for complex applications</li>
              </ul>
            </div>

            <div className="flex space-x-4">
              <a
                href={grant.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-app-primary text-white px-4 py-2 rounded-md hover:bg-app-primary/90 transition-colors text-center"
              >
                Start Application
              </a>
              <Link
                to="/settings"
                className="flex-1 border border-app-primary text-app-primary px-4 py-2 rounded-md hover:bg-app-primary/10 transition-colors text-center"
              >
                Document Checklist
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Eligibility Checker Modal */}
      <EligibilityChecker
        grant={grant}
        variant="modal"
        isOpen={showEligibilityChecker}
        onClose={() => setShowEligibilityChecker(false)}
      />
    </div>
  )
}