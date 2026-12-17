import { lireJeton } from '../auth/session'
import { ApiError, request } from './client'

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080'

export const monReleve = () => request('/api/me/releve')

export async function telechargerRelevePdf(chemin = '/api/me/releve/pdf', nomParDefaut = 'releve.pdf') {
  const headers = new Headers()
  const jeton = lireJeton()
  if (jeton) headers.set('Authorization', `Bearer ${jeton}`)

  const reponse = await fetch(`${BASE_URL}${chemin}`, { headers })
  if (!reponse.ok) {
    throw new ApiError(reponse.status)
  }

  const disposition = reponse.headers.get('Content-Disposition')
  const match = disposition?.match(/filename="(.+)"/)
  const nomFichier = match ? match[1] : nomParDefaut

  const blob = await reponse.blob()
  const url = URL.createObjectURL(blob)
  const lien = document.createElement('a')
  lien.href = url
  lien.download = nomFichier
  lien.click()
  URL.revokeObjectURL(url)
}
