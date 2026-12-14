import { useAuth } from '../auth/useAuth'

export default function CoursCard({ cours, onModifier, onSupprimer }) {
  const { aRole } = useAuth()
  return (
    <article className="carte">
      <h3>
        {cours.code} – {cours.intitule}
      </h3>
      <p>{cours.credits} crédits</p>
      {aRole('ADMIN') && (
        <div className="barre">
          <button className="secondaire" onClick={onModifier}>
            Modifier
          </button>
          <button className="danger" onClick={onSupprimer}>
            Supprimer
          </button>
        </div>
      )}
    </article>
  )
}
