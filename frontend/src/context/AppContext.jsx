import React, { createContext, useState, useContext } from 'react'
import axios from 'axios'

const AppContext = createContext()

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [apiBase] = useState(import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000')

  const api = axios.create({
    baseURL: apiBase,
    headers: { 'Content-Type': 'application/json' }
  })

  return (
    <AppContext.Provider value={{ user, setUser, api }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
export default AppContext
