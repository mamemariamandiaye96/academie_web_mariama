import { request } from './client'

export const listerCours = () => request('/api/cours')
export const obtenirCours = (id) => request(`/api/cours/${id}`)

export const creerCours = (c) =>
  request('/api/cours', { method: 'POST', body: JSON.stringify(c) })

export const modifierCours = (id, c) =>
  request(`/api/cours/${id}`, { method: 'PUT', body: JSON.stringify(c) })

export const supprimerCours = (id) =>
  request(`/api/cours/${id}`, { method: 'DELETE' })
