import { beforeEach, describe, expect, it } from 'vitest'
import { decoderJeton, estExpire } from '../auth/jwt'
import { ecrireJeton, lireJeton } from '../auth/session'

function fabriquerJeton(payload) {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  const body = btoa(JSON.stringify(payload))
  return `${header}.${body}.signature`
}

describe('Authentification JWT et Session', () => {
  beforeEach(() => sessionStorage.clear())

  it('décode le nom utilisateur, retire ROLE_ et filtre FACTOR_PASSWORD', () => {
    const expFutur = Math.floor(Date.now() / 1000) + 3600
    const token = fabriquerJeton({ sub: 'admin', roles: ['ROLE_ADMIN', 'FACTOR_PASSWORD'], exp: expFutur })
    const utilisateur = decoderJeton(token)
    expect(utilisateur.username).toBe('admin')
    expect(utilisateur.roles).toEqual(['ADMIN'])
    expect(estExpire(utilisateur)).toBe(false)
  })
  it('détecte un jeton expiré', () => {
    const expPasse = Math.floor(Date.now() / 1000) - 60
    expect(estExpire(decoderJeton(fabriquerJeton({ sub: 'MAT001', roles: ['ETUDIANT'], exp: expPasse })))).toBe(true)
  })
  it('renvoie null pour un jeton malformé', () => {
    expect(decoderJeton('jeton.invalide')).toBeNull()
  })
  it('enregistre, lit et supprime le jeton dans sessionStorage', () => {
    expect(lireJeton()).toBeNull()
    ecrireJeton('abc.def.ghi')
    expect(lireJeton()).toBe('abc.def.ghi')
    ecrireJeton(null)
    expect(lireJeton()).toBeNull()
  })
})
