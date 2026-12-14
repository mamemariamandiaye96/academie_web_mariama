import { useQueryClient } from '@tanstack/react-query'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { connexion } from '../api/auth'
import { definirSurNonAutorise } from '../api/client'
import { AuthContext } from './context'
import { decoderJeton, estExpire } from './jwt'
import { ecrireJeton, lireJeton } from './session'

export function AuthProvider({ children }) {
  const queryClient = useQueryClient()
  const [jeton, setJeton] = useState(lireJeton)

  const utilisateur = useMemo(() => {
    const u = jeton ? decoderJeton(jeton) : null
    return u && !estExpire(u) ? u : null
  }, [jeton])

  const seDeconnecter = useCallback(() => {
    ecrireJeton(null)
    setJeton(null)
    queryClient.clear()
  }, [queryClient])

  const seConnecter = useCallback(async (username, motDePasse) => {
    const reponse = await connexion(username, motDePasse)
    const token = reponse.accessToken ?? reponse.token
    ecrireJeton(token)
    setJeton(token)
  }, [])

  useEffect(() => {
    definirSurNonAutorise(seDeconnecter)
  }, [seDeconnecter])

  useEffect(() => {
    if (!utilisateur) return
    const delai = utilisateur.expiration - Date.now()
    const minuteur = setTimeout(seDeconnecter, Math.max(delai, 0))
    return () => clearTimeout(minuteur)
  }, [utilisateur, seDeconnecter])

  const aRole = useCallback(
    (...roles) => !!utilisateur && roles.some((r) => utilisateur.roles.includes(r)),
    [utilisateur],
  )

  const valeur = useMemo(
    () => ({ utilisateur, seConnecter, seDeconnecter, aRole }),
    [utilisateur, seConnecter, seDeconnecter, aRole],
  )

  return <AuthContext.Provider value={valeur}>{children}</AuthContext.Provider>
}
