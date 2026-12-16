import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../api'
import Layout from '../Layout'

const SESSIONS = ['09:00 - 11:00', '13:00 - 15:00', '15:00 - 17:00']
const today = () => new Date().toLocaleDateString('en-CA') // YYYY-MM-DD

export default function SpotDetail() {
  const { id } = useParams()
  const [date, setDate] = useState(today())
  const [spot, setSpot] = useState(null)
  const [count, setCount] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
      if (!id || id === 'undefined') return;
    api.get(`/spots/${id}`, { params: { date } }).then(({ data }) => {
      setSpot(data.spot)
      setCount(data.vaccinations_count)
    })
  }, [id, date])

  const register = async (e) => {
    e.preventDefault()
    try {
      const { data } = await api.post('/vaccinations', { spot_id: Number(id), date })
      alert(data.message)
    } catch (err) {
      alert(err.response?.data?.message ?? 'Register failed')
    }
    navigate('/dashboard')
  }

  if (!spot) return null
  const perSession = Math.floor(spot.capacity / 3)

  return (
    <Layout
      title={spot.name}
      subtitle={spot.address}
      action={<a href="#" className="btn btn-primary" onClick={register}>Register vaccination</a>}
    >
      <div className="row mb-3">
        <div className="col-md-3">
          <div className="form-group">
            <label htmlFor="vaccination-date">Select vaccination date</label>
            <input type="date" id="vaccination-date" className="form-control"
                   value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="row mb-5">
        {SESSIONS.map((time, i) => (
          <div className="col-md-4" key={i}>
            <div className="card card-default">
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h4>Session {i + 1}</h4>
                  <span className="text-muted">{time}</span>
                </div>
                <div className="row">
                  {Array.from({ length: perSession }, (_, j) => {
                    const n = i * perSession + j + 1
                    const cls = n <= count ? 'filled' : n === count + 1 ? 'bg-primary text-white' : ''
                    return (
                      <div className="col-4 mb-4" key={n}>
                        <div className={`slot ${cls}`}> #{n} </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  )
}