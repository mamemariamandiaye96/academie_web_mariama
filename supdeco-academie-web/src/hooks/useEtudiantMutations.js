import { useMutation, useQueryClient } from '@tanstack/react-query'
import { creerEtudiant } from '../api/etudiants'

export function useCreerEtudiant() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (e) => creerEtudiant(e),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['etudiants'] }),
  })
}
