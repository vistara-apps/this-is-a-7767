import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react'
import { useUser } from '../context/UserContext'

export default function Onboarding() {
  const navigate = useNavigate()
  const { dispatch } = useUser()
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    industry: '',
    location: '',
    demographics: '',
    businessSize: '',
    revenue: '',
    interests: [],
    notificationPreferences: {
      email: true,
      push: true,
      frequency: 'daily'
    }
  })

  const steps = [
    {
      title: 'Tell us about your business',
      description: 'Help us find the most relevant grants for you',
      fields: ['industry', 'businessSize', 'revenue']
    },
    {
      title: 'Where are you located?',
      description: 'Many grants are location-specific',
      fields: ['location']
    },
    {
      title: 'Business demographics',
      description: 'Some grants target specific demographics',
      fields: ['demographics']
    },
    {
      title: 'Notification preferences',
      description: 'How would you like to be notified about new grants?',
      fields: ['notificationPreferences']
    }
  ]

  const industries = [
    'Technology', 'Healthcare', 'Manufacturing', 'Retail', 'Agriculture',
    'Construction', 'Education', 'Finance', 'Energy', 'Transportation', 'Other'
  ]

  const locations = [
    'California', 'New York', 'Texas', 'Florida', 'Illinois',
    'Pennsylvania', 'Ohio', 'Michigan', 'Georgia', 'North Carolina', 'Other'
  ]

  const demographics = [
    'Women-Owned', 'Minority-Owned', 'Veteran-Owned', 'LGBTQ-Owned', 
    'Rural Business', 'None of the above'
  ]

  const businessSizes = [
    'Startup (< 3 years)', 'Small (< 50 employees)', 
    'Medium (50-250 employees)', 'Large (250+ employees)'
  ]

  const revenueRanges = [
    'Under $100K', '$100K - $500K', '$500K - $1M', 
    '$1M - $5M', '$5M - $10M', 'Over $10M'
  ]

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      handleComplete()
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleComplete = () => {
    // Save user data and criteria
    dispatch({ 
      type: 'LOGIN', 
      payload: { 
        email: 'user@example.com', 
        name: 'User',
        userId: 'user-1'
      } 
    })
    
    dispatch({
      type: 'UPDATE_CRITERIA',
      payload: {
        industry: formData.industry,
        location: formData.location,
        demographics: formData.demographics,
        minGrantSize: 0,
        maxGrantSize: 100000
      }
    })

    dispatch({
      type: 'UPDATE_PREFERENCES',
      payload: formData.notificationPreferences
    })

    navigate('/')
  }

  const isStepValid = () => {
    const currentStepFields = steps[currentStep].fields
    
    if (currentStep === 0) {
      return formData.industry && formData.businessSize && formData.revenue
    } else if (currentStep === 1) {
      return formData.location
    } else if (currentStep === 2) {
      return formData.demographics
    } else if (currentStep === 3) {
      return true // Notification preferences have defaults
    }
    
    return false
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What industry is your business in? *
              </label>
              <select
                value={formData.industry}
                onChange={(e) => handleInputChange('industry', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
              >
                <option value="">Select your industry</option>
                {industries.map(industry => (
                  <option key={industry} value={industry}>{industry}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What's your business size? *
              </label>
              <select
                value={formData.businessSize}
                onChange={(e) => handleInputChange('businessSize', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
              >
                <option value="">Select business size</option>
                {businessSizes.map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What's your annual revenue? *
              </label>
              <select
                value={formData.revenue}
                onChange={(e) => handleInputChange('revenue', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
              >
                <option value="">Select revenue range</option>
                {revenueRanges.map(range => (
                  <option key={range} value={range}>{range}</option>
                ))}
              </select>
            </div>
          </div>
        )

      case 1:
        return (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Where is your business located? *
            </label>
            <select
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
            >
              <option value="">Select your location</option>
              {locations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>
        )

      case 2:
        return (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              Does your business fall into any of these categories?
            </label>
            <div className="space-y-3">
              {demographics.map(demo => (
                <label key={demo} className="flex items-center">
                  <input
                    type="radio"
                    name="demographics"
                    value={demo}
                    checked={formData.demographics === demo}
                    onChange={(e) => handleInputChange('demographics', e.target.value)}
                    className="mr-3 text-app-primary focus:ring-app-primary"
                  />
                  <span className="text-sm text-gray-700">{demo}</span>
                </label>
              ))}
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">
                How would you like to receive notifications?
              </label>
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.notificationPreferences.email}
                    onChange={(e) => handleInputChange('notificationPreferences', {
                      ...formData.notificationPreferences,
                      email: e.target.checked
                    })}
                    className="mr-3 text-app-primary focus:ring-app-primary"
                  />
                  <span className="text-sm text-gray-700">Email notifications</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.notificationPreferences.push}
                    onChange={(e) => handleInputChange('notificationPreferences', {
                      ...formData.notificationPreferences,
                      push: e.target.checked
                    })}
                    className="mr-3 text-app-primary focus:ring-app-primary"
                  />
                  <span className="text-sm text-gray-700">Push notifications</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                How often would you like to receive alerts?
              </label>
              <select
                value={formData.notificationPreferences.frequency}
                onChange={(e) => handleInputChange('notificationPreferences', {
                  ...formData.notificationPreferences,
                  frequency: e.target.value
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
              >
                <option value="immediate">Immediately</option>
                <option value="daily">Daily digest</option>
                <option value="weekly">Weekly summary</option>
              </select>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-app-bg to-white flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to GrantLoom</h1>
          <p className="text-gray-600">Let's set up your personalized grant alerts</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Step {currentStep + 1} of {steps.length}</span>
            <span className="text-sm text-gray-600">{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-app-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-app-surface rounded-lg shadow-card p-8 mb-8">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {steps[currentStep].title}
            </h2>
            <p className="text-gray-600">
              {steps[currentStep].description}
            </p>
          </div>

          {renderStep()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            onClick={handleNext}
            disabled={!isStepValid()}
            className="flex items-center space-x-2 px-6 py-2 bg-app-primary text-white rounded-md hover:bg-app-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <span>{currentStep === steps.length - 1 ? 'Get Started' : 'Next'}</span>
            {currentStep === steps.length - 1 ? (
              <CheckCircle className="w-4 h-4" />
            ) : (
              <ArrowRight className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  )
}