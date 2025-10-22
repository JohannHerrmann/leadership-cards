import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AuthProvider } from '@/contexts/AuthContext'
import Login from '@/pages/Login'

describe('Auth pages render', () => {
  it('renders login page', () => {
    render(
      <AuthProvider>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </AuthProvider>
    )

    // 🩵 Option A: nur den Button prüfen
    expect(screen.getAllByText(/login/i)[0]).toBeInTheDocument()

    // 🩶 Option B (besser lesbar): spezifischer auf die Überschrift zielen
    // expect(screen.getByRole('heading', { name: /login/i })).toBeInTheDocument()
  })
})
