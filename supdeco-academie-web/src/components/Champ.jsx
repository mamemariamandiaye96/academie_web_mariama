export default function Champ({ id, label, erreur, children }) {
  return (
    <div className="champ">
      <label htmlFor={id}>{label}</label>
      {children}
      {erreur && (
        <p role="alert" className="msg">
          {erreur.message}
        </p>
      )}
    </div>
  )
}
