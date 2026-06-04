import axios from 'axios'

export const client = axios.create({
  baseURL: 'https://backendjwt-production.up.railway.app',
  headers: { 'Content-Type': 'application/json' },
})

export async function loginApi({ email, password }) {
  const userData = {
    id: 0,                  
    email: email,
    password: password,
    role: ""                 
  }
  
  const { data } = await client.post('/login', userData)
  return data.token
}