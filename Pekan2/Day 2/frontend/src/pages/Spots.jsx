import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import api from '../api'
import Layout from '../Layout'

const SERVE = { 1: 'Only first vaccination', 2: 'Only second vaccination', 3: 'Both vaccination' }

export default function Spots() {
  const [params] = useSearchParams()
  const dose = Number(params.get('dose') ?? 1)
  const [spots, setSpots] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/spots')
      .then(({ data }) => {
        console.log("Data spots:", data.spots) // Cek F12 Console untuk lihat datanya
        setSpots(data.spots ?? [])
      })
      .catch((err) => {
        console.error("Gagal mengambil data spots:", err)
      })
  }, [])

  const district = localStorage.getItem('district') ?? 'Your District'

  return (
    <Layout title={dose === 1 ? 'First Vaccination' : 'Second Vaccination'}>
      <div className="section-header mb-4">
        <h4 className="section-title text-muted font-weight-normal">
          List Vaccination Spots in {district}
        </h4>
      </div>
      <div className="section-body">
        {spots.length === 0 ? (
          <div className="alert alert-info">
            No vaccination spots available for your district right now.
          </div>
        ) : (
          spots.map((s) => {
            const available = s.serve === 3 || s.serve === dose
            const vaccines = Object.entries(s.available_vaccines ?? {})
              .filter(([, ok]) => ok)
              .map(([n]) => n)
              .join(', ')
            const spotId = s.id ?? s.spot_id

            return (
              <article 
                key={spotId} 
                className={`spot ${available ? '' : 'unavailable'}`}
                onClick={() => available && navigate(`/spots/${spotId}?dose=${dose}`)}
              >
                <div className="row">
                  <div className="col-5">
                    <h5 className="text-primary">{s.name}</h5>
                    <span className="text-muted">{s.address}</span>
                  </div>
                  <div className="col-4">
                    <h5>Available vaccines</h5>
                    <span className="text-muted">{vaccines || '-'}.</span>
                  </div>
                  <div className="col-3">
                    <h5>Serve</h5>
                    <span className="text-muted">{SERVE[s.serve]}</span>
                  </div>
                </div>
              </article>
            )
          })
        )}
      </div>
    </Layout>
  )
}