import { useAuth } from '@/contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await signOut()
    navigate('/login')
  }

  return (
    <div className="p-6">
      <h1 className="mb-2 text-2xl font-semibold">Dashboard</h1>
      <p className="mb-6 text-sm text-gray-600">
        Eingeloggt als <span className="font-medium">{user?.email}</span>
      </p>
      <button
        onClick={handleLogout}
        className="rounded bg-gray-800 px-3 py-2 text-white hover:bg-black"
      >
        Logout
      </button>
    </div>
  )
}
