import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import LoginPage from './pages/LoginPage'
import Dashboard from './pages/Dashboard'
import ValidationPage from './pages/ValidationPage'
import VacancyList from './pages/VacancyList'
import VacancyDetail from './pages/VacancyDetail'

const Protected = ({ children }) => (
  <ProtectedRoute>{children}</ProtectedRoute>
)

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
      <Route path="/validations/create" element={<Protected><ValidationPage /></Protected>} />
      <Route path="/job-vacancies" element={<Protected><VacancyList /></Protected>} />
      <Route path="/job-vacancies/:id" element={<Protected><VacancyDetail /></Protected>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}