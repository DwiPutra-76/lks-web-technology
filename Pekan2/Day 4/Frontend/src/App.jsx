import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import LoginPage from './pages/Auth/LoginPage'
import RegisterPage from './pages/Auth/RegisPage'
import Page from './pages/Page'
import PageBuilder from './pages/PageBuilder'
import PreviewPage from './pages/PreviewPage'

function GuestOnly({ children }) {
  return localStorage.getItem('token')
    ? <Navigate to="/pages" replace />
    : children
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/pages" replace />} />

      <Route
        path="/login"
        element={<GuestOnly><LoginPage /></GuestOnly>}
      />

      <Route
        path="/register"
        element={<GuestOnly><RegisterPage /></GuestOnly>}
      />

      <Route
        path="/pages"
        element={<ProtectedRoute><Page /></ProtectedRoute>}
      />

      <Route
        path="/pages/:slug/builder"
        element={<ProtectedRoute><PageBuilder /></ProtectedRoute>}
      />

      <Route
        path="/pages/:slug/preview"
        element={<ProtectedRoute><PreviewPage /></ProtectedRoute>}
      />

      <Route path="*" element={<Navigate to="/pages" replace />} />
    </Routes>
  )
}