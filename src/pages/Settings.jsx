import React, { useState } from 'react'
import { Save, Bell, FileText, User, Filter } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { useGrants } from '../context/GrantContext'
import { documentChecklist } from '../data/mockData'

export default function Settings() {
  const { state, dispatch } = useUser()
  const { filterGrants } = useGrants()
  const [activeTab, setActiveTab] = useState('criteria')
  const [formData, setFormData] = useState({
    criteria: { ...state.criteria },
    notificationPreferences: { ...state.notificationPreferences }
  })
  const [checkedDocuments, setCheckedDocuments] = useState({})

  const tabs = [
    { id: 'criteria', label: 'Grant Criteria', icon: Filter },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'documents', label: 'Document Prep', icon: FileText },
    { id: 'profile', label: 'Profile', icon: User }
  ]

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

  const handleCriteriaChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      criteria: { ...prev.criteria, [field]: value }
    }))
  }

  const handleNotificationChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      notificationPreferences: { ...prev.notificationPreferences, [field]: value }
    }))
  }

  const handleSaveCriteria = () => {
    dispatch({ type: 'UPDATE_CRITERIA', payload: formData.criteria })
    filterGrants(formData.criteria)
  }

  const handleSaveNotifications = () => {
    dispatch({ type: 'UPDATE_PREFERENCES', payload: formData.notificationPreferences })
  }

  const handleDocumentCheck = (docId) => {
    setCheckedDocuments(prev => ({
      ...prev,
      [docId]: !prev[docId]
    }))
  }

  const categorizedDocuments = documentChecklist.reduce((acc, doc) => {
    if (!acc[doc.category]) {
      acc[doc.category] = []
    }
    acc[doc.category].push(doc)
    return acc
  }, {})

  return (
    <div className="max-w-4xl mx-auto px-5 py-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Manage your grant preferences and account settings</p>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 overflow-x-auto">
            {tabs.map(tab => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-app-primary text-app-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-app-surface rounded-lg shadow-card border border-gray-200 p-6">
        {activeTab === 'criteria' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Grant Search Criteria</h3>
              <p className="text-gray-600 mb-6">
                Update your criteria to receive more relevant grant recommendations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Industry
                </label>
                <select
                  value={formData.criteria.industry}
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
                  value={formData.criteria.location}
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
                  value={formData.criteria.demographics}
                  onChange={(e) => handleCriteriaChange('demographics', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
                >
                  <option value="">All Businesses</option>
                  {demographics.map(demo => (
                    <option key={demo} value={demo}>{demo}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Grant Amount Range
                </label>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Minimum</label>
                    <input
                      type="number"
                      value={formData.criteria.minGrantSize}
                      onChange={(e) => handleCriteriaChange('minGrantSize', parseInt(e.target.value) || 0)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Maximum</label>
                    <input
                      type="number"
                      value={formData.criteria.maxGrantSize}
                      onChange={(e) => handleCriteriaChange('maxGrantSize', parseInt(e.target.value) || 100000)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
                      placeholder="100000"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleSaveCriteria}
                className="flex items-center space-x-2 bg-app-primary text-white px-4 py-2 rounded-md hover:bg-app-primary/90 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save Criteria</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Preferences</h3>
              <p className="text-gray-600 mb-6">
                Choose how and when you want to receive grant alerts.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Notification Methods</h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.notificationPreferences.email}
                      onChange={(e) => handleNotificationChange('email', e.target.checked)}
                      className="mr-3 text-app-primary focus:ring-app-primary"
                    />
                    <div>
                      <span className="text-sm font-medium text-gray-700">Email Notifications</span>
                      <p className="text-xs text-gray-500">Receive grant alerts via email</p>
                    </div>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.notificationPreferences.push}
                      onChange={(e) => handleNotificationChange('push', e.target.checked)}
                      className="mr-3 text-app-primary focus:ring-app-primary"
                    />
                    <div>
                      <span className="text-sm font-medium text-gray-700">Push Notifications</span>
                      <p className="text-xs text-gray-500">Receive notifications in your browser</p>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-3">Notification Frequency</h4>
                <select
                  value={formData.notificationPreferences.frequency}
                  onChange={(e) => handleNotificationChange('frequency', e.target.value)}
                  className="w-full max-w-xs px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
                >
                  <option value="immediate">Immediately</option>
                  <option value="daily">Daily digest</option>
                  <option value="weekly">Weekly summary</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleSaveNotifications}
                className="flex items-center space-x-2 bg-app-primary text-white px-4 py-2 rounded-md hover:bg-app-primary/90 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save Preferences</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'documents' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Document Preparation Checklist</h3>
              <p className="text-gray-600 mb-6">
                Keep track of common documents needed for grant applications.
              </p>
            </div>

            {Object.entries(categorizedDocuments).map(([category, docs]) => (
              <div key={category} className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">{category}</h4>
                <div className="space-y-3">
                  {docs.map(doc => (
                    <label key={doc.id} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                      <input
                        type="checkbox"
                        checked={checkedDocuments[doc.id] || false}
                        onChange={() => handleDocumentCheck(doc.id)}
                        className="mt-1 text-app-primary focus:ring-app-primary"
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-gray-900">{doc.name}</span>
                          {doc.required && (
                            <span className="inline-flex px-2 py-1 text-xs bg-red-100 text-red-700 rounded-md">
                              Required
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{doc.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            ))}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">Tips for Document Preparation</h4>
              <ul className="text-blue-800 text-sm space-y-1">
                <li>• Keep digital copies of all documents organized in folders</li>
                <li>• Update financial documents regularly</li>
                <li>• Have multiple formats ready (PDF, Word, etc.)</li>
                <li>• Consider having documents professionally reviewed</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Information</h3>
              <p className="text-gray-600 mb-6">
                Manage your account information and preferences.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  defaultValue="John Doe"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  defaultValue="user@example.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Name
                </label>
                <input
                  type="text"
                  placeholder="Your Business Name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="(555) 123-4567"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
                />
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h4 className="font-medium text-gray-900 mb-4">Subscription Plan</h4>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">Free Plan</span>
                  <span className="text-sm bg-green-100 text-green-700 px-2 py-1 rounded-md">Active</span>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  Limited to 5 grant alerts per month
                </p>
                <button className="bg-app-primary text-white px-4 py-2 rounded-md hover:bg-app-primary/90 transition-colors text-sm">
                  Upgrade to Pro ($10/month)
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <button className="flex items-center space-x-2 bg-app-primary text-white px-4 py-2 rounded-md hover:bg-app-primary/90 transition-colors">
                <Save className="w-4 h-4" />
                <span>Save Profile</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}