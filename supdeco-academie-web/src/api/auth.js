import { request } from './client'

export const connexion = (username, motDePasse) =>
  request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, motDePasse }),
  })
