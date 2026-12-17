import { useState } from 'react'
import { telechargerRelevePdf } from '../api/releve'
import { useAuth } from '../auth/useAuth'
import { useInscrire, useInscriptions, useSaisirNote } from '../hooks/useInscriptions'
import ErrorMessage from './ErrorMessage'
import InscriptionForm from './InscriptionForm'
import NoteForm from './NoteForm'

export default function EtudiantDetail({ etudiant, onFermer }) {
  const { aRole } = useAuth()
  const peutSaisir = aRole('ADMIN', 'ENSEIGNANT')
  const [erreurPdf, setErreurPdf] = useState(null)
  const { data, isPending, isError, error } = useInscriptions(etudiant.id)
  const inscrire = useInscrire(etudiant.id)
  const saisirNote = useSaisirNote(etudiant.id)

  async function exporterPdf() {
    setErreurPdf(null)
    try {
      await telechargerRelevePdf(
        `/api/etudiants/${etudiant.id}/releve/pdf`,
        `releve-${etudiant.matricule}.pdf`,
      )
    } catch (e) {
      setErreurPdf(e)
    }
  }

  return (
    <section
      className="carte"
      aria-label={`Détail de ${etudiant.prenom} ${etudiant.nom}`}
    >
      <div className="barre" style={{ justifyContent: 'space-between' }}>
        <h3>
          {etudiant.prenom} {etudiant.nom} ({etudiant.matricule})
        </h3>
        <div className="barre">
          {peutSaisir && (
            <button onClick={exporterPdf}>Télécharger en PDF</button>
          )}
          {onFermer && (
            <button className="secondaire" onClick={onFermer}>
              Fermer
            </button>
          )}
        </div>
      </div>

      {erreurPdf && <ErrorMessage error={erreurPdf} />}
      {isPending && <p>Chargement des inscriptions...</p>}
      {isError && <ErrorMessage error={error} />}
      {data && (
        <table>
          <thead>
            <tr>
              <th>Cours</th>
              <th>Année</th>
              <th>Note</th>
              {peutSaisir && <th>Saisir</th>}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 && (
              <tr>
                <td colSpan={4}>Aucune inscription.</td>
              </tr>
            )}
            {data.map((i) => (
              <tr key={i.id}>
                <td>{i.coursCode}</td>
                <td>{i.anneeUniversitaire}</td>
                <td>{i.note ?? '-'}</td>
                {peutSaisir && (
                  <td>
                    <NoteForm
                      onSoumettre={(note) => saisirNote.mutateAsync({ id: i.id, note })}
                    />
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <InscriptionForm onSoumettre={(v) => inscrire.mutateAsync(v)} />
    </section>
  )
}
