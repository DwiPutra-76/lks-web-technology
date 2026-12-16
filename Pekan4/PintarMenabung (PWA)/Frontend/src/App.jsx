// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'
import { Route, Routes } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import GuestRoute from './GuestRoute'
import Register from './pages/Register';
import Login from './pages/Login';
import Overview from './pages/Overview';
import Layout from './components/Layout'
// import WalletDetail from './pages/WalletDetail';

function App() {
  return (
    <Routes>
      <Route element={<GuestRoute/>}>
        <Route path='/register' element={<Register></Register>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Overview />} />
          {/* <Route path="/wallets/:walletId" element={<WalletDetail />} /> */}
          {/* <Route path="/wallets/:walletId" element={<WalletDetail />} /> */}
        </Route>
      </Route>
    </Routes>
  )
}

export default App
