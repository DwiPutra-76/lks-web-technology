import { Routes, Route } from 'react-router-dom'
import RegisterPage from './pages/Auth/RegisPage';
import LoginPage from './pages/Auth/LoginPage';
import HomePage from './pages/HomePage';

function App() {
  return (
    <Routes>
      <Route path='/register' element={<RegisterPage></RegisterPage>}></Route>
      <Route path='/login' element={<LoginPage></LoginPage>}></Route>
      <Route path='/homepage' element={<HomePage></HomePage>}></Route>
    </Routes>
  )
}

export default App
