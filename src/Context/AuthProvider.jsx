import { useState, useEffect } from 'react'
import { useLogin } from '../Hooks/useLogin'
import { jwtDecode } from 'jwt-decode'
import { client } from '../services/AuthService'
import { AuthContext } from './AuthContext'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const loginMutation = useLogin()

  useEffect(() => {
    const storedToken = localStorage.getItem('authToken')
    if (storedToken) {
      setToken(storedToken)
      client.defaults.headers.common.Authorization = `Bearer ${storedToken}`
      const decoded = jwtDecode(storedToken)
      setUser({ email: decoded.email, role: decoded.role })
    }
  }, [])

  const login = async (email, password) => {
    const newToken = await loginMutation.mutateAsync({ email, password })
    localStorage.setItem('authToken', newToken)
    client.defaults.headers.common.Authorization = `Bearer ${newToken}`
    setToken(newToken)
    const decoded = jwtDecode(newToken)
    const userData = { email, role: decoded.role }
    setUser(userData)
    return userData
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    delete client.defaults.headers.common.Authorization
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{
      user,
      token,
      login,
      logout,
      loginLoading: loginMutation.isLoading,
      loginError: loginMutation.isError,
    }}>
      {children}
    </AuthContext.Provider>
  )
}