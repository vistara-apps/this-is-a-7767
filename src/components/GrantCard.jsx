import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, MapPin, DollarSign, Bookmark, BookmarkCheck } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { format } from 'date-fns'

export default function GrantCard({ grant, variant = 'default' }) {
  const { state, dispatch } = useUser()
  const [isCollapsed, setIsCollapsed] = useState(variant === 'collapsed')
  const isSaved = state.savedGrants.includes(grant.grantId)

  const handleSave = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (isSaved) {
      dispatch({ type: 'UNSAVE_GRANT', payload: grant.grantId })
    } else {
      dispatch({ type: 'SAVE_GRANT', payload: grant.grantId })
    }
  }

  const deadlineDate = new Date(grant.deadline)
  const isUrgent = (deadlineDate - new Date()) < (7 * 24 * 60 * 60 * 1000) // 7 days

  return (
    <div className="bg-app-surface rounded-lg shadow-card border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-200">
      <div className="p-4 sm:p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <span className="inline-flex px-2 py-1 text-xs font-medium bg-app-accent/10 text-app-accent rounded-md">
                {grant.status}
              </span>
              {isUrgent && (
                <span className="inline-flex px-2 py-1 text-xs font-medium bg-red-100 text-red-700 rounded-md">
                  Urgent
                </span>
              )}
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
              {grant.title}
            </h3>
          </div>
          <button
            onClick={handleSave}
            className="ml-4 p-2 rounded-md hover:bg-gray-100 transition-colors"
          >
            {isSaved ? (
              <BookmarkCheck className="w-5 h-5 text-app-accent" />
            ) : (
              <Bookmark className="w-5 h-5 text-gray-400" />
            )}
          </button>
        </div>

        {!isCollapsed && (
          <p className="text-gray-600 mb-4 line-clamp-3">
            {grant.description}
          </p>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          {grant.categories.slice(0, 3).map((category, index) => (
            <span
              key={index}
              className="inline-flex px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-md"
            >
              {category}
            </span>
          ))}
        </div>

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

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            to={`/grant/${grant.grantId}`}
            className="flex-1 bg-app-primary text-white px-4 py-2 rounded-md hover:bg-app-primary/90 transition-colors text-center text-sm font-medium"
          >
            View Details
          </Link>
          <button className="flex-1 border border-app-primary text-app-primary px-4 py-2 rounded-md hover:bg-app-primary/10 transition-colors text-sm font-medium">
            Quick Check
          </button>
        </div>
      </div>
    </div>
  )
}