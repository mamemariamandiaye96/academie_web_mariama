import { ApiError } from './client'

export function afficherErreurServeur(e, setError) {
  if (e instanceof ApiError && e.status === 400 && e.problem?.erreurs) {
    for (const [champ, message] of Object.entries(e.problem.erreurs)) {
      setError(champ, { type: 'server', message })
    }
    return
  }
  const message =
    e instanceof ApiError ? e.message : 'Impossible de joindre le serveur.'
  setError('root.serveur', { type: 'server', message })
}
