import React, { useState } from 'react'
import { CheckCircle, XCircle, AlertCircle, X } from 'lucide-react'

export default function EligibilityChecker({ grant, variant = 'modal', isOpen, onClose }) {
  const [responses, setResponses] = useState({})
  const [showResults, setShowResults] = useState(false)

  const questions = [
    {
      id: 'businessSize',
      question: 'What is your business size?',
      type: 'select',
      options: ['Startup (< 3 years)', 'Small (< 50 employees)', 'Small to Medium', 'Medium (50-250 employees)'],
      requirement: grant?.eligibility?.businessSize
    },
    {
      id: 'industry',
      question: 'What industry is your business in?',
      type: 'select',
      options: ['Technology', 'Healthcare', 'Manufacturing', 'Retail', 'Agriculture', 'Any', 'Clean Energy'],
      requirement: grant?.eligibility?.industry
    },
    {
      id: 'location',
      question: 'Where is your business located?',
      type: 'select',
      options: ['California', 'New York', 'Texas', 'Florida', 'Colorado', 'Rural Texas counties', 'California residents'],
      requirement: grant?.eligibility?.location
    },
    {
      id: 'revenue',
      question: 'What is your annual revenue?',
      type: 'select',
      options: ['Under $1M annually', 'Under $2M annually', 'Under $3M annually', '$3M+ annually'],
      requirement: grant?.eligibility?.revenue
    }
  ]

  const handleResponse = (questionId, value) => {
    setResponses(prev => ({ ...prev, [questionId]: value }))
  }

  const calculateEligibility = () => {
    let score = 0
    let total = 0
    const details = []

    questions.forEach(question => {
      if (question.requirement && responses[question.id]) {
        total++
        const isMatch = responses[question.id] === question.requirement || 
                       question.requirement === 'Any' ||
                       responses[question.id].toLowerCase().includes(question.requirement.toLowerCase()) ||
                       question.requirement.toLowerCase().includes(responses[question.id].toLowerCase())
        
        if (isMatch) {
          score++
          details.push({ question: question.question, status: 'pass', response: responses[question.id] })
        } else {
          details.push({ question: question.question, status: 'fail', response: responses[question.id] })
        }
      }
    })

    return { score, total, percentage: total > 0 ? (score / total) * 100 : 0, details }
  }

  const handleSubmit = () => {
    setShowResults(true)
  }

  const results = showResults ? calculateEligibility() : null

  if (variant === 'modal' && !isOpen) return null

  const content = (
    <div className={variant === 'modal' ? 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4' : ''}>
      <div className={variant === 'modal' ? 'bg-app-surface rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto' : 'bg-app-surface rounded-lg shadow-card border border-gray-200'}>
        <div className="p-6">
          {variant === 'modal' && (
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Eligibility Check</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}

          {grant && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">{grant.title}</h3>
              <p className="text-sm text-gray-600">Amount: ${grant.amount.toLocaleString()}</p>
            </div>
          )}

          {!showResults ? (
            <div className="space-y-6">
              <p className="text-gray-600">Answer a few quick questions to check your basic eligibility for this grant.</p>
              
              {questions.map((question, index) => (
                <div key={question.id}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {index + 1}. {question.question}
                  </label>
                  <select
                    value={responses[question.id] || ''}
                    onChange={(e) => handleResponse(question.id, e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-app-primary"
                  >
                    <option value="">Select an option</option>
                    {question.options.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              ))}

              <button
                onClick={handleSubmit}
                disabled={Object.keys(responses).length < questions.length}
                className="w-full bg-app-primary text-white px-4 py-2 rounded-md hover:bg-app-primary/90 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Check Eligibility
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                  results.percentage >= 80 ? 'bg-green-100' : 
                  results.percentage >= 60 ? 'bg-yellow-100' : 'bg-red-100'
                }`}>
                  {results.percentage >= 80 ? (
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  ) : results.percentage >= 60 ? (
                    <AlertCircle className="w-8 h-8 text-yellow-600" />
                  ) : (
                    <XCircle className="w-8 h-8 text-red-600" />
                  )}
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {results.percentage >= 80 ? 'Highly Eligible' : 
                   results.percentage >= 60 ? 'Potentially Eligible' : 'Limited Eligibility'}
                </h3>
                
                <p className="text-gray-600 mb-4">
                  You meet {results.score} out of {results.total} basic requirements ({Math.round(results.percentage)}%)
                </p>
              </div>

              <div className="space-y-3">
                {results.details.map((detail, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50">
                    {detail.status === 'pass' ? (
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{detail.question}</p>
                      <p className="text-sm text-gray-600">Your answer: {detail.response}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">Next Steps</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Review the full grant requirements</li>
                  <li>• Prepare required documentation</li>
                  <li>• Consider consulting with a grant specialist</li>
                  <li>• Submit your application before the deadline</li>
                </ul>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowResults(false)}
                  className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Check Another Grant
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 bg-app-primary text-white px-4 py-2 rounded-md hover:bg-app-primary/90 transition-colors"
                >
                  View Full Grant
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )

  return content
}