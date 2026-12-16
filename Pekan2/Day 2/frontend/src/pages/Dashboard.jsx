import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import Layout from '../Layout'

const fmtDate = (d) =>
  new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

const Row = ({ label, children }) => (
  <tr><th>{label}</th><td className="text-muted">{children}</td></tr>
)

function Box({ title, children, table }) {
  return (
    <div className="col-md-4">
      <div className="card card-default">
        <div className={`card-header ${table ? 'border-0' : ''}`}><h5 className="mb-0">{title}</h5></div>
        <div className={`card-body ${table ? 'p-0' : ''}`}>{children}</div>
      </div>
    </div>
  )
}

function VaccinationBox({ title, v, dose }) {
  if (!v) {
    return (
      <Box title={title}>
        <Link to={`/spots?dose=${dose}`}>+ Register vaccination</Link>
      </Box>
    )
  }
  const done = !!v.vaccine
  return (
    <Box title={title} table>
      <table className="table table-striped mb-0">
        <tbody>
          <tr>
            <th>Status</th>
            <td><span className={`badge ${done ? 'badge-primary' : 'badge-info'}`}>{done ? 'Vaccinated' : 'Registered'}</span></td>
          </tr>
          <Row label="Date">{fmtDate(v.vaccination_date)}</Row>
          <Row label="Spot">{v.spot.name}</Row>
          <Row label="Vaccine">{v.vaccine?.name ?? '-'}</Row>
          <Row label="Vaccinator">{v.vaccinator?.name ?? '-'}</Row>
        </tbody>
      </table>
    </Box>
  )
}

export default function Dashboard() {
  const [consultation, setConsultation] = useState(undefined)
  const [vacc, setVacc] = useState({ first: null, second: null })

  useEffect(() => {
    api.get('/consultations').then(({ data }) => setConsultation(data.consultation ?? null))
    api.get('/vaccinations').then(({ data }) => {
        setVacc({
            first: data.vaccinations?.First ?? null,
            second: data.vaccinations?.Second ?? null,
        })
    })
  }, [])

  const c = consultation
  const accepted = c?.status === 'accepted'
  const badge = { accepted: 'badge-primary', pending: 'badge-info' }[c?.status] ?? 'badge-danger'

  return (
    <Layout title="Dashboard">
      <section className="consultation-section mb-5">
        <div className="section-header mb-3"><h4 className="section-title text-muted">My Consultation</h4></div>
        <div className="row">
          {c === undefined ? null : c === null ? (
            <Box title="Consultation"><Link to="/consultation">+ Request consultation</Link></Box>
          ) : (
            <Box title="Consultation" table>
              <table className="table table-striped mb-0">
                <tbody>
                  <tr>
                    <th>Status</th>
                    <td><span className={`badge ${badge}`} style={{ textTransform: 'capitalize' }}>{c.status}</span></td>
                  </tr>
                  <Row label="Disease History">{c.disease_history ?? '-'}</Row>
                  <Row label="Current Symptoms">{c.current_symptoms ?? '-'}</Row>
                  <Row label="Doctor Name">{c.doctor?.name ?? '-'}</Row>
                  <Row label="Doctor Notes">{c.doctor_notes ?? '-'}</Row>
                </tbody>
              </table>
            </Box>
          )}
        </div>
      </section>

      <section className="mb-5">
        <div className="section-header mb-3"><h4 className="section-title text-muted">My Vaccinations</h4></div>
        <div className="section-body">
          {!accepted ? (
            <div className="alert alert-warning">
              Your consultation must be approved by doctor to get the vaccine.
            </div>
          ) : (
            <div className="row">
              <VaccinationBox title="First Vaccination" v={vacc.first} dose={1} />
              {vacc.first && (
                <VaccinationBox title="Second Vaccination" v={vacc.second} dose={2} />
                )}
            </div>
          )}
        </div>
      </section>
    </Layout>
  )
}