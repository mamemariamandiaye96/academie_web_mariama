import { useEffect, useState } from 'react'
import { useAuth } from '../auth/useAuth'
import CoursCard from './CoursCard'
import CoursForm from './CoursForm'
import ErrorMessage from './ErrorMessage'
import { useCours } from '../hooks/useCours'
import {
  useCreerCours,
  useModifierCours,
  useSupprimerCours,
} from '../hooks/useCoursMutations'

export default function CoursPage() {
  const { aRole } = useAuth()
  const { data, isPending, isError, error } = useCours()
  const creer = useCreerCours()
  const modifier = useModifierCours()
  const supprimer = useSupprimerCours()

  const [recherche, setRecherche] = useState('')
  const [ordre, setOrdre] = useState('asc')
  const [edition, setEdition] = useState(null)

  const cours = data ?? []
  const filtres = cours.filter((c) =>
    c.intitule.toLowerCase().includes(recherche.toLowerCase()),
  )
  const visibles = [...filtres].sort((a, b) =>
    ordre === 'asc' ? a.code.localeCompare(b.code) : b.code.localeCompare(a.code),
  )

  useEffect(() => {
    document.title = `Cours (${visibles.length}) – Supdeco Académie`
  }, [visibles.length])

  if (isPending) return <p>Chargement des cours...</p>
  if (isError) return <ErrorMessage error={error} />

  return (
    <section>
      <h2>Cours</h2>
      <div className="barre">
        <input
          placeholder="Rechercher un cours"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <button
          className="secondaire"
          onClick={() => setOrdre(ordre === 'asc' ? 'desc' : 'asc')}
        >
          Trier par code ({ordre === 'asc' ? '↑' : '↓'})
        </button>
        {aRole('ADMIN') && (
          <button onClick={() => setEdition('nouveau')}>Nouveau cours</button>
        )}
      </div>

      {edition === 'nouveau' && (
        <CoursForm
          onSoumettre={async (valeurs) => {
            await creer.mutateAsync(valeurs)
            setEdition(null)
          }}
          onAnnuler={() => setEdition(null)}
        />
      )}
      {edition && edition !== 'nouveau' && (
        <CoursForm
          valeursInitiales={{
            code: edition.code,
            intitule: edition.intitule,
            credits: edition.credits,
          }}
          onSoumettre={async (valeurs) => {
            await modifier.mutateAsync({ id: edition.id, ...valeurs })
            setEdition(null)
          }}
          onAnnuler={() => setEdition(null)}
        />
      )}

      <p>{visibles.length} cours affichés</p>
      {supprimer.isError && <ErrorMessage error={supprimer.error} />}
      <div className="grille">
        {visibles.map((c) => (
          <CoursCard
            key={c.id}
            cours={c}
            onModifier={() => setEdition(c)}
            onSupprimer={() => {
              if (window.confirm(`Supprimer le cours ${c.code} ?`))
                supprimer.mutate(c.id)
            }}
          />
        ))}
      </div>
    </section>
  )
}
