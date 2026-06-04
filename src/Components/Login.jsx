import { useRef, useContext } from 'react'
import { AuthContext } from '../Context/AuthContext'
import { useNavigate } from '@tanstack/react-router'

export default function Login() {
  const { login, loginLoading, loginError } = useContext(AuthContext)
  const emailRef = useRef()
  const passwordRef = useRef()
  const navigate = useNavigate()

const handleSubmit = async (e) => {
  e.preventDefault()
  try {
    await login(emailRef.current.value, passwordRef.current.value)
    navigate({ to: '/' })
  } catch (error) {
    console.error('Login failed', error)
    console.error('Respuesta del backend:', error.response?.data)  
  }
}

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto mt-10 p-6 bg-gray-50 rounded-lg shadow">
      <input ref={emailRef} type="text" placeholder="Correo" className="w-full px-3 py-2 mb-4 border rounded" />
      <input ref={passwordRef} type="password" placeholder="Contraseña" className="w-full px-3 py-2 mb-4 border rounded" />
      <button type="submit" disabled={loginLoading} className="w-full py-2 px-4 bg-blue-600 text-white rounded">
        {loginLoading ? 'Ingresando...' : 'Ingresar'}
      </button>
      {loginError && <p className="mt-2 text-sm text-red-600">Credenciales incorrectas</p>}
    </form>
  )
}