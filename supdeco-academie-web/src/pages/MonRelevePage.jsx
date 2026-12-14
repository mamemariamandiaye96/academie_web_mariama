import { useQuery } from '@tanstack/react-query'
import { monReleve } from '../api/releve'
import ErrorMessage from '../components/ErrorMessage'

export default function MonRelevePage() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['mon-releve'],
    queryFn: monReleve,
  })

  if (isPending) return <p>Chargement du relevé...</p>
  if (isError) return <ErrorMessage error={error} />

  const notes = data.notes ?? []

  return (
    <section>
      <h2>
        Relevé de notes – {data.prenom} {data.nom} ({data.matricule})
      </h2>
      {data.filiere && <p><strong>Filière :</strong> {data.filiere}</p>}
      <table>
        <thead>
          <tr>
            <th>Cours</th>
            <th>Intitulé</th>
            <th>Crédits</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {notes.length === 0 && (
            <tr>
              <td colSpan={4}>Aucune inscription enregistrée.</td>
            </tr>
          )}
          {notes.map((n, idx) => (
            <tr key={`${n.codeCours}-${idx}`}>
              <td>{n.codeCours}</td>
              <td>{n.intitule}</td>
              <td>{n.credits}</td>
              <td>{n.note ?? '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        <strong>Moyenne pondérée :</strong>{' '}
        {data.moyenne != null ? Number(data.moyenne).toFixed(2) : 'non disponible'}
      </p>
    </section>
  )
}
