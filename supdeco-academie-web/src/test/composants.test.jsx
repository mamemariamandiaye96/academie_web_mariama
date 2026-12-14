import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ApiError } from '../api/client'
import ErrorMessage from '../components/ErrorMessage'
import Pagination from '../components/Pagination'

describe('Composants Pagination et ErrorMessage', () => {
  it('désactive Précédent sur la page 1 et appelle onChange sur Suivant', () => {
    const onChange = vi.fn()
    render(<Pagination page={1} totalPages={3} onChange={onChange} />)
    expect(screen.getByText('Page 1 / 3')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Précédent' })).toBeDisabled()
    fireEvent.click(screen.getByRole('button', { name: 'Suivant' }))
    expect(onChange).toHaveBeenCalledWith(2)
  })
  it('désactive Suivant sur la dernière page', () => {
    render(<Pagination page={3} totalPages={3} onChange={() => {}} />)
    expect(screen.getByRole('button', { name: 'Suivant' })).toBeDisabled()
  })
  it('affiche un message explicite pour une erreur 403 et une panne réseau', () => {
    const { rerender } = render(<ErrorMessage error={new ApiError(403)} />)
    expect(screen.getByRole('alert')).toHaveTextContent(/pas le droit/i)
    rerender(<ErrorMessage error={new TypeError('Failed to fetch')} />)
    expect(screen.getByRole('alert')).toHaveTextContent(/Impossible de joindre l'API/i)
  })
})
