import { useAuth } from '../auth/useAuth'

export default function AccueilPage() {
  const { utilisateur } = useAuth()
  return (
    <section>
      <h2>Bienvenue, {utilisateur.username}</h2>
      <p>
        Utilisez le menu pour consulter les cours, les étudiants ou votre relevé de
        notes.
      </p>
    </section>
  )
}
