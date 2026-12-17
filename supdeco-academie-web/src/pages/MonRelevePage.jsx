import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { monReleve, telechargerRelevePdf } from '../api/releve'
import ErrorMessage from '../components/ErrorMessage'

export default function MonRelevePage() {
  const [erreurPdf, setErreurPdf] = useState(null)
  const [telechargement, setTelechargement] = useState(false)
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['mon-releve'],
    queryFn: monReleve,
  })

  if (isPending) return <p>Chargement du relevé...</p>
  if (isError) return <ErrorMessage error={error} />

  const notes = data.notes ?? []

  async function exporterPdf() {
    setErreurPdf(null)
    setTelechargement(true)
    try {
      await telechargerRelevePdf('/api/me/releve/pdf', `releve-${data.matricule}.pdf`)
    } catch (e) {
      setErreurPdf(e)
    } finally {
      setTelechargement(false)
    }
  }

  return (
    <section>
      <div className="barre" style={{ justifyContent: 'space-between' }}>
        <h2>
          Relevé de notes – {data.prenom} {data.nom} ({data.matricule})
        </h2>
        <button onClick={exporterPdf} disabled={telechargement}>
          {telechargement ? 'Génération...' : 'Télécharger en PDF'}
        </button>
      </div>
      {erreurPdf && <ErrorMessage error={erreurPdf} />}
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
