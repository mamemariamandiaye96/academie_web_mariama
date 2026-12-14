import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { AuthContext } from '../auth/context'
import LoginPage from '../pages/LoginPage'

function renderLogin(seConnecter = vi.fn()) {
  const qc = new QueryClient()
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={['/login']}>
        <AuthContext.Provider value={{ utilisateur: null, seConnecter, seDeconnecter: vi.fn(), aRole: () => false }}>
          <LoginPage />
        </AuthContext.Provider>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('Page LoginPage', () => {
  it('affiche le formulaire de connexion avec ses étiquettes accessibles', () => {
    renderLogin()
    expect(screen.getByLabelText('Identifiant')).toBeInTheDocument()
    expect(screen.getByLabelText('Mot de passe')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Se connecter' })).toBeInTheDocument()
  })
  it('affiche les erreurs de validation si les champs sont vides', async () => {
    const seConnecter = vi.fn()
    renderLogin(seConnecter)
    fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }))
    expect(await screen.findByText('Identifiant obligatoire')).toBeInTheDocument()
    expect(screen.getByText('Mot de passe obligatoire')).toBeInTheDocument()
    expect(seConnecter).not.toHaveBeenCalled()
  })
  it('appelle seConnecter avec les identifiants saisis', async () => {
    const seConnecter = vi.fn().mockResolvedValue(undefined)
    renderLogin(seConnecter)
    fireEvent.change(screen.getByLabelText('Identifiant'), { target: { value: 'admin' } })
    fireEvent.change(screen.getByLabelText('Mot de passe'), { target: { value: 'Admin#2026' } })
    fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }))
    await waitFor(() => expect(seConnecter).toHaveBeenCalledWith('admin', 'Admin#2026'))
  })
})
