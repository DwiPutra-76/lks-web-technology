import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import Dashboard from './pages/Dashboard'
import RequestConsultation from './pages/RequestConsultation'
import Spots from './pages/Spots'
import SpotDetail from './pages/SpotDetail'
import ProtectedRoute from './ProtectedRoute'

const P = ({ children }) => <ProtectedRoute>{children}</ProtectedRoute>

export default function App() {
  return (
    <Routes>
      <Route path='/login' element={<LoginPage />} />
      <Route path='/dashboard' element={<P><Dashboard /></P>} />
      <Route path='/consultation' element={<P><RequestConsultation /></P>} />
      <Route path='/spots' element={<P><Spots /></P>} />
      <Route path='/spots/:id' element={<P><SpotDetail /></P>} />
      <Route path='*' element={<Navigate to='/dashboard' replace />} />
    </Routes>
  )
}