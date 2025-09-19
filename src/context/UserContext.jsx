import React, { createContext, useContext, useReducer, useEffect } from 'react'

const UserContext = createContext()

const initialState = {
  user: null,
  isAuthenticated: false,
  criteria: {
    industry: '',
    location: '',
    demographics: '',
    minGrantSize: 0,
    maxGrantSize: 100000
  },
  notificationPreferences: {
    email: true,
    push: true,
    frequency: 'daily'
  },
  savedGrants: [],
  reminders: []
}

function userReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true
      }
    case 'LOGOUT':
      return {
        ...initialState
      }
    case 'UPDATE_CRITERIA':
      return {
        ...state,
        criteria: { ...state.criteria, ...action.payload }
      }
    case 'UPDATE_PREFERENCES':
      return {
        ...state,
        notificationPreferences: { ...state.notificationPreferences, ...action.payload }
      }
    case 'SAVE_GRANT':
      return {
        ...state,
        savedGrants: [...state.savedGrants, action.payload]
      }
    case 'UNSAVE_GRANT':
      return {
        ...state,
        savedGrants: state.savedGrants.filter(id => id !== action.payload)
      }
    case 'ADD_REMINDER':
      return {
        ...state,
        reminders: [...state.reminders, action.payload]
      }
    case 'REMOVE_REMINDER':
      return {
        ...state,
        reminders: state.reminders.filter(r => r.id !== action.payload)
      }
    case 'LOAD_STATE':
      return {
        ...state,
        ...action.payload
      }
    default:
      return state
  }
}

export function UserProvider({ children }) {
  const [state, dispatch] = useReducer(userReducer, initialState)

  useEffect(() => {
    const savedState = localStorage.getItem('grantloom-user')
    if (savedState) {
      dispatch({ type: 'LOAD_STATE', payload: JSON.parse(savedState) })
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('grantloom-user', JSON.stringify(state))
  }, [state])

  return (
    <UserContext.Provider value={{ state, dispatch }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}