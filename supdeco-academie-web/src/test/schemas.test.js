import { describe, expect, it } from 'vitest'
import { coursSchema } from '../schemas/cours'
import { etudiantSchema } from '../schemas/etudiant'
import { inscriptionSchema, noteSchema } from '../schemas/inscription'

describe('Schémas de validation Zod', () => {
  it('valide un cours conforme', () => {
    expect(coursSchema.safeParse({ code: 'GL101', intitule: 'Java', credits: 4 }).success).toBe(true)
  })
  it('rejette un cours avec code vide ou crédits > 30', () => {
    expect(coursSchema.safeParse({ code: '  ', intitule: 'Java', credits: 4 }).success).toBe(false)
    expect(coursSchema.safeParse({ code: 'GL101', intitule: 'Java', credits: 45 }).success).toBe(false)
  })
  it('valide un étudiant conforme', () => {
    expect(etudiantSchema.safeParse({ matricule: 'MAT010', nom: 'Diop', prenom: 'Awa', email: 'awa.diop@supdeco.sn', filiereId: 1 }).success).toBe(true)
  })
  it('rejette un e-mail invalide', () => {
    expect(etudiantSchema.safeParse({ matricule: 'MAT010', nom: 'Diop', prenom: 'Awa', email: 'pas-un-email', filiereId: 1 }).success).toBe(false)
  })
  it('valide le format année universitaire AAAA-AAAA', () => {
    expect(inscriptionSchema.safeParse({ coursId: 1, annee: '2025-2026' }).success).toBe(true)
    expect(inscriptionSchema.safeParse({ coursId: 1, annee: '2025/2026' }).success).toBe(false)
  })
  it('accepte une note entre 0 et 20 et rejette 21 ou -1', () => {
    expect(noteSchema.safeParse({ note: 15.5 }).success).toBe(true)
    expect(noteSchema.safeParse({ note: 21 }).success).toBe(false)
    expect(noteSchema.safeParse({ note: -1 }).success).toBe(false)
  })
})
