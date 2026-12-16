import api from '../api';
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../Layout';

export default function LoginPage() {
    const [idCard, setIdCard] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const response = await api.post('/auth/login', { id_card_number: idCard, password })
      
      const res = response.data;

      // Mengambil data berdasarkan struktur objek/array dari backend Anda
      const token = res.token;
      const name = res[0]?.name;
      const district = res[1]?.regional?.district || res.regional?.district || '';

      // Simpan ke localStorage
      localStorage.setItem('token', token || '');
      localStorage.setItem('name', name || '');
      localStorage.setItem('district', district);
        
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err.response?.data?.message ?? 'Network error')
    }
  }
    
    return (
        <Layout title='Vaccination Platform'>
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <form action="" onSubmit={submit} className="card card-default">
                        <div className="card-header"><h4 className="mb-0">Login</h4></div>
                        <div className="card-body">
                            {error && <div className="alert alert-danger">{error}</div>}
                            <div className="form-group row align-items-center">
                                <div className="col-4 text-right">ID Card Number</div>
                                <div className="col-8">
                                    <input value={idCard} onChange={(e) => setIdCard(e.target.value)} className="form-control" />
                                </div>                  
                            </div>
                            <div className="form-group row align-items-center">
                                <div className="col-4 text-right">Password</div>
                                <div className="col-8">
                                    <input value={password} type='password' onChange={(e) => setPassword(e.target.value)} className="form-control" />
                                </div>
                            </div>

                            <div className="form-group row align-items-center mt-4">
                                <div className="col-4"></div>
                                <div className="col-8"> <button className="btn btn-primary">Login</button></div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}