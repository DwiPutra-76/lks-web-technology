import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api, { getErrors } from '../../api'

export default function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    document.title = 'Register — WelBuilder'
  }, [])

  async function submit(event) {
    event.preventDefault()
    setErrors({})
    setBusy(true)

    try {
      const { data } = await api.post('/register', form)
      localStorage.setItem('token', data.data.token)
      localStorage.setItem('user', JSON.stringify(data.data))
      navigate('/login', { replace: true })
    } catch (error) {
      setErrors(getErrors(error))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth-panel auth-panel--right">
      <form className="auth-card" onSubmit={submit}>
        <header className="auth-card__header">
          <h1 className="auth-card__title">Create Account</h1>
          <p className="auth-card__subtitle">
            Start building your pages today
          </p>
        </header>

        <div className="auth-card__body">
          {errors.general && (
            <p className="form-error" role="alert">{errors.general}</p>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="name">Full Name</label>
            <input
              className={`form-input ${errors.name ? 'form-input--error' : ''}`}
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
            />
            {errors.name && (
              <span className="form-error">{errors.name}</span>
            )}
          </div>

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
            <label className="form-label" htmlFor="password">Password</label>
            <input
              className={`form-input ${errors.password ? 'form-input--error' : ''}`}
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              value={form.password}
              onChange={(event) =>
                setForm({ ...form, password: event.target.value })
              }
            />
            {errors.password
              ? <span className="form-error">{errors.password}</span>
              : <span className="form-hint">Minimum 6 characters</span>}
          </div>

          <button
            className="btn btn--primary btn--full"
            type="submit"
            disabled={busy}
          >
            {busy ? 'Creating account…' : 'Create Account'}
          </button>
        </div>

        <footer className="auth-card__footer">
          <span>Already have an account?</span>
          <Link to="/login">Sign in</Link>
        </footer>
      </form>
    </div>
  )
}