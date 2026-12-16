import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api, { getErrors } from '../../api'

export default function LoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    document.title = 'Login — WelBuilder'
  }, [])

  async function submit(event) {
    event.preventDefault()
    setErrors({})
    setBusy(true)

    try {
        const { data } = await api.post('/login', form)
        const token = data.token ?? data.data?.token
        const userData = data.data && typeof data.data === 'object' ? data.data : data

        if (!token) {
            setErrors({ general: 'Token tidak ditemukan pada response login.' })
            return
        }

        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify(userData))
        navigate('/pages', { replace: true })
    } catch (error) {
        setErrors(getErrors(error))
    } finally {
        setBusy(false)
    }
  }

  return (
    <div className="auth-panel">
      <form className="auth-card" onSubmit={submit}>
        <header className="auth-card__header">
          <h1 className="auth-card__title">Sign In</h1>
          <p className="auth-card__subtitle">
            Enter your credentials to continue
          </p>
        </header>

        <div className="auth-card__body">
          {errors.general && (
            <p className="form-error" role="alert">{errors.general}</p>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email Address
            </label>
            <input
              className={`form-input ${errors.email ? 'form-input--error' : ''}`}
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(event) =>
                setForm({ ...form, email: event.target.value })
              }
            />
            {errors.email && (
              <span className="form-error">{errors.email}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Password
            </label>
            <input
              className={`form-input ${errors.password ? 'form-input--error' : ''}`}
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={form.password}
              onChange={(event) =>
                setForm({ ...form, password: event.target.value })
              }
            />
            {errors.password && (
              <span className="form-error">{errors.password}</span>
            )}
          </div>

          <button
            className="btn btn--primary btn--full"
            type="submit"
            disabled={busy}
          >
            {busy ? 'Signing in…' : 'Sign In'}
          </button>
        </div>

        <footer className="auth-card__footer">
          <span>Don't have an account?</span>
          <Link to="/register">Create one</Link>
        </footer>
      </form>
    </div>
  )
}