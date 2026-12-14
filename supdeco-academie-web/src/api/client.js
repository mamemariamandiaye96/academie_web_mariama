import { lireJeton } from '../auth/session'

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080'

export class ApiError extends Error {
  constructor(status, problem) {
    super(problem?.detail ?? problem?.title ?? `Erreur HTTP ${status}`)
    this.name = 'ApiError'
    this.status = status
    this.problem = problem
  }
}

let surNonAutorise = null

export function definirSurNonAutorise(f) {
  surNonAutorise = f
}

export async function request(chemin, options = {}) {
  const headers = new Headers(options.headers)
  headers.set('Accept', 'application/json')
  if (options.body) headers.set('Content-Type', 'application/json')

  const jeton = lireJeton()
  if (jeton) headers.set('Authorization', `Bearer ${jeton}`)

  const reponse = await fetch(`${BASE_URL}${chemin}`, { ...options, headers })

  if (reponse.status === 401 && !chemin.startsWith('/api/auth/')) {
    surNonAutorise?.()
  }

  if (!reponse.ok) {
    let problem
    try {
      problem = await reponse.json()
    } catch {
      // corps absent ou non JSON
    }
    throw new ApiError(reponse.status, problem)
  }

  if (reponse.status === 204) return undefined
  return await reponse.json()
}
