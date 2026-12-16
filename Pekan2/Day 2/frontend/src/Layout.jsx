import { Link, useNavigate } from 'react-router-dom'
import api from './api'

export default function Layout({ title, subtitle, action, center, guest, children }) {
    const navigate = useNavigate()

    const logout = async (e) => {
        e.preventDefault()
        try {
            const { data } = await api.post('/auth/logout')
            alert(data.message)
        } catch (err) {
            alert(err.response?.data?.message ?? 'Logout Failed')
        } finally {
            localStorage.clear()
            navigate('/auth/login', { replace: true })
        }
    }

    return (
        <>
        <nav className="navbar navbar-expand-md navbar-dark fixed-top bg-primary">
            <div className="container">
                <Link className="navbar-brand" to={guest ? '/login' : '/dashboard'}>
                    Vaccination Platform 
                </Link>

                <ul className="navbar-nav ml-auto flex-row">
                    {guest ? (
                        <li className="nav-item"><span className="nav-link">Login</span></li>
                    ) : (
                        <>
                            <li className="nav-item"><span className="nav-link">{localStorage.getItem('name')}</span></li>
                            <li className="nav-item"><a className="nav-link" href="#" onClick={logout}>Logout</a></li>
                        </>
                    )}
                </ul>
            </div>
        </nav>

        <main>
            <header className="jumbotron">
                <div className={`container d-flex justify-content-between align-items-center ${center ? 'text-center justify-content-center' : ''}`}>
                    <div className='container mt-4'>
                        <h1 className="display-4 text-center">{title}</h1>
                        {subtitle && <span className="text-muted">{subtitle}</span>}
                    </div>
                    {action}
                </div>
            </header>
            <div className="container mb-5">{children}</div>
        </main>

        <footer>
            <div className="container">
                <div className="text-center py-4 text-muted">Copyright &copy; 2021 - Web Tech ID</div>
            </div>
        </footer>
        </>
    )
}