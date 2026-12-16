import { Link, Outlet, useNavigate } from 'react-router-dom';
import api from '../api';

export default function Layout() {
  const navigate = useNavigate();

  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/logout');
    } finally {
      localStorage.removeItem('token');
      navigate('/login', { replace: true });
    }
  };

  return (
    <>
      <header className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="brand">
            <span className="brand-logo">P</span>
            <span>PintarMenabung</span>
          </Link>
          <div className="nav-actions">
            <a href="/login" className="btn btn-logout" onClick={handleLogout}>Logout</a>
          </div>
        </div>
      </header>
      <Outlet />
    </>
  );
}