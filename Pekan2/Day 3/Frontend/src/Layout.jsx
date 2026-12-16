import { Link, useNavigate } from 'react-router-dom'
import api from './api'

export default function Layout({
  title,
  subtitle,
  action,
  guest = false,
  children,
}) {
  const navigate = useNavigate()

  async function logout() {
    let message = 'Logout successful'

    try {
      const { data } = await api.post('/auth/logout')
      message = data.message || message
    } catch (error) {
      message = error.response?.data?.message || 'Logout failed'
    } finally {
      localStorage.removeItem('token')
      localStorage.removeItem('name')
      localStorage.removeItem('district')
      window.alert(message)
      navigate('/login', { replace: true })
    }
  }

  return (
    <>
      <nav className="navbar navbar-expand-md navbar-dark fixed-top bg-primary">
        <div className="container">
          <Link className="navbar-brand" to={guest ? '/login' : '/dashboard'}>
            Job Seekers Platform
          </Link>

          <ul className="navbar-nav ml-auto flex-row align-items-center">
            {guest ? (
              <li className="nav-item">
                <Link className="nav-link" to="/login">Login</Link>
              </li>
            ) : (
              <>
                <li className="nav-item">
                  <span className="nav-link">{localStorage.getItem('name')}</span>
                </li>
                <li className="nav-item">
                  <button className="nav-link btn btn-link" onClick={logout}>
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </nav>

      <main>
        <header className="jumbotron">
          <div className={`container${subtitle ? ' text-center' : ''}`}>
            <h1 className="display-4">{title}</h1>
            {subtitle && <span className="text-muted">{subtitle}</span>}
            {action}
          </div>
        </header>

        <div className="container">{children}</div>
      </main>

      <footer>
        <div className="container">
          <div className="text-center py-4 text-muted">
            Copyright © 2022 - Web Tech ID
          </div>
        </div>
      </footer>
    </>
  )
}