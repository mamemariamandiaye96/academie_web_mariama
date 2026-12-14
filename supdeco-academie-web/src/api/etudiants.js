import { request } from './client'

export function listerEtudiants({ page, size, filiereCode }) {
  const params = new URLSearchParams({ page: String(page), size: String(size) })
  if (filiereCode) params.set('filiereCode', filiereCode)
  return request(`/api/etudiants?${params}`)
}

export const creerEtudiant = (e) =>
  request('/api/etudiants', { method: 'POST', body: JSON.stringify(e) })

export const obtenirEtudiant = (id) => request(`/api/etudiants/${id}`)
