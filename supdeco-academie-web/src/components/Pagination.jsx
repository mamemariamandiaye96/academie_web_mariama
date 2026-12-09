export default function Pagination({ page, totalPages, onChange }) {
  return (
    <div className="pagination">
      <button
        className="secondaire"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        Précédent
      </button>
      <span>
        Page {page} / {Math.max(totalPages, 1)}
      </span>
      <button
        className="secondaire"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        Suivant
      </button>
    </div>
  )
}
