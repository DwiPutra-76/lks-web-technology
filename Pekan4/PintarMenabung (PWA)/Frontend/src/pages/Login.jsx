import api from '../api'
import { useNavigate, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function Login() {
    const navigate = useNavigate()
    const [form, setForm] = useState({ email: '', password: '' })
    const [errors, setError] = useState({})
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        document.title = 'Login'
    })

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError({})
        setLoading(true)
        try {
            const res = await api.post('/auth/login', form)
            const token = res.data.data?.[0]?.token ?? res.data.data?.token ?? res.data.token
            if (!token) {
                setError({ email: ['Token tidak ditemukan pada response server.'] })
                return
            }
            localStorage.setItem('token', token)
            navigate('/', { replace: true })
        } catch  (err) {
            const data = err.response?.data
            if (data?.errors) {
                setError(data.errors)
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
        <header className="navbar">
            <div className="navbar-inner">
            <Link to="/" className="brand">
                <span className="brand-logo">P</span>
                <span>PintarMenabung</span>
            </Link>
            </div>
        </header>

        <main className="auth-wrapper">
            <div className="auth-card">
            <div className="auth-header">
                <h1>Welcome Back</h1>
                <p>Log in to manage your PintarMenabung wallets</p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                <label className="form-label" htmlFor="email">Email</label>
                <input
                    type="email"
                    id="email"
                    value={form.email}
                    onChange={handleChange}
                    name="email"
                    className="form-control"
                    placeholder="john.doe@gmail.com"
                    required
                />
                {errors.email && <span className="error-message">{errors.email[0]}</span>}
                </div>

                <div className="form-group">
                <label className="form-label" htmlFor="password">Password</label>
                <input
                    type="password"
                    id="password"
                    value={form.password}
                    onChange={handleChange}
                    name="password"
                    className="form-control"
                    placeholder="••••••••"
                    required
                />
                {errors.password && <span className="error-message">{errors.password[0]}</span>}
                </div>

                <button disabled={loading} type="submit" className="btn btn-primary btn-block">Login</button>
            </form>

            <div className="auth-footer">
                Don't have an account? <Link to="/register">Register</Link>
            </div>
            </div>
        </main>
        </>
    )
}