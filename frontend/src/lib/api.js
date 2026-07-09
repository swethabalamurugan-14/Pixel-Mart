/**
 * api.js — central Axios-like fetch wrapper for PixelMart backend
 * Base URL: http://localhost:5000
 *
 * Usage:
 *   import api from '../lib/api'
 *   const data = await api.post('/auth/login', { email, password })
 *   const data = await api.get('/assets?category=UI')
 */

const BASE_URL = 'http://localhost:5000/api'
const TOKEN_KEY = 'pixelmart_token'

export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const setToken = (t) => localStorage.setItem(TOKEN_KEY, t)
export const removeToken = () => localStorage.removeItem(TOKEN_KEY)

async function request(method, path, body) {
  const token = getToken()

  const headers = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    ...(body ? { body: JSON.stringify(body) } : {}),
  })

  const data = await res.json()

  if (!res.ok) {
    // Throw a real error with the server's message so callers can catch it
    throw new Error(data.message || `Request failed with status ${res.status}`)
  }

  return data
}

const api = {
  get:    (path)        => request('GET',    path),
  post:   (path, body)  => request('POST',   path, body),
  patch:  (path, body)  => request('PATCH',  path, body),
  delete: (path)        => request('DELETE', path),
}

export default api
