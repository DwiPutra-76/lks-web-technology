import { Link, useNavigate } from 'react-router-dom'
import api from '../api'

export default function Navbar() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  async function logout() {
    try {
      await api.post('/logout')
    } catch {
      // Hapus sesi lokal meskipun token sudah tidak berlaku.
    }

    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login', { replace: true })
  }

  return (
    <nav className="navbar">
      <Link to="/pages" className="navbar__brand">
        WelBuilder
      </Link>

      <div className="navbar__actions">
        {user?.name && (
          <span className="btn btn--ghost btn--sm">{user.name}</span>
        )}

        <button
          className="btn btn--ghost btn--sm"
          type="button"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </nav>
  )
}