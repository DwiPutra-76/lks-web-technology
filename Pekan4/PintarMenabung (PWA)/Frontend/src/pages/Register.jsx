import api from '../api'
import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Register() {
    const navigate = useNavigate()
    const [form, setForm] = useState({name: '', email: '', password: ''})
    const [errors, setError] = useState({})
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        document.title = 'Register'
    })

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError({})
        setLoading(true)
        try {
            const res = await api.post('/auth/register', form)
            const token = res.data.data?.[0]?.token ?? res.data.data?.token ?? res.data.token
            localStorage.setItem('token', token)
            navigate('/', { replace: true })
        } catch (err) {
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
                    <h1>Create Account</h1>
                    <p>Start tracking your income &amp; expenses</p>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                    <div className="form-group">
                    <label className="form-label" htmlFor="name">Full Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        className="form-control"
                        placeholder="Enter the Fullname"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />
                    {errors.name && <span className="error-message">{errors.name[0]}</span>}
                    </div>

                    <div className="form-group">
                    <label className="form-label" htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        value={form.email}
                        name="email"
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Input your email"
                        required
                    />
                    {errors.email && <span className="error-message">{errors.email[0]}</span>}
                    </div>

                    <div className="form-group">
                    <label className="form-label" htmlFor="password">Password</label>
                    <input
                        type="password"
                        value={form.password}
                        id="password"
                        name="password"
                        onChange={handleChange}
                        className="form-control"
                        placeholder="••••••••"
                        required
                    />
                    {errors.password && <span className="error-message">{errors.password[0]}</span>}
                    </div>

                    <button type="submit" className="btn btn-primary btn-block" disabled={loading}>Register</button>
                </form>

                <div className="auth-footer">
                    Already have an account? <Link to="/login">Login</Link>
                </div>
                </div>
            </main>
        </>
    )
}