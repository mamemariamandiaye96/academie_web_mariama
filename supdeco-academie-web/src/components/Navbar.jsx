export default function Navbar({ onglet, onChangerOnglet }) {
  return (
    <nav className="nav">
      <button
        className={onglet === 'cours' ? '' : 'secondaire'}
        onClick={() => onChangerOnglet('cours')}
      >
        Cours
      </button>
      <button
        className={onglet === 'etudiants' ? '' : 'secondaire'}
        onClick={() => onChangerOnglet('etudiants')}
      >
        Étudiants
      </button>
    </nav>
  )
}
