import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Layout from '../Layout'
import api from '../api'

export default function LoginPage() {
  const [idCard, setIdCard] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  if (localStorage.getItem('token')) {
    return <Navigate to="/dashboard" replace />
  }

  async function submit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const { data } = await api.post('/auth/login', {
        id_card_number: idCard,
        password,
      })

      localStorage.setItem('token', data.token)
      localStorage.setItem('name', data.name || '')
      localStorage.setItem('district', data.regional?.district || '')
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'ID Card Number or Password incorrect'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout title="Job Seeker" guest>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <form className="card" onSubmit={submit}>
            <div className="card-header">
              <h4 className="mb-0">Login</h4>
            </div>

            <div className="card-body">
              {error && <div className="alert alert-danger">{error}</div>}

              <div className="form-group">
                <label htmlFor="id-card">ID Card Number</label>
                <input
                  id="id-card"
                  className="form-control"
                  value={idCard}
                  onChange={(event) => setIdCard(event.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
              </div>

              <button className="btn btn-primary" disabled={loading}>
                {loading ? 'Logging in…' : 'Login'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  )
}