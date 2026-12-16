import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../Layout'
import api from '../api'

export default function VacancyList() {
  const [vacancies, setVacancies] = useState([])
  const [appliedIds, setAppliedIds] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const [vacancyResponse, applicationResponse] = await Promise.all([
          api.get('/job_vacancies'),
          api.get('/applications'),
        ])

        setVacancies(vacancyResponse.data.vacancies || [])
        setAppliedIds(
          (applicationResponse.data.vacancies || []).map((item) => Number(item.id))
        )
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load job vacancies')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  return (
    <Layout title="Job Vacancies">
      <div className="section-header mb-4">
        <h4 className="section-title text-muted font-weight-normal">
          List of Job Vacancies
        </h4>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {loading && <p>Loading…</p>}
      {!loading && !error && vacancies.length === 0 && (
        <div className="alert alert-info">No job vacancies found.</div>
      )}

      <div className="section-body">
        {vacancies.map((vacancy) => {
          const unavailable = appliedIds.includes(Number(vacancy.id))
          const positions = vacancy.available_position || []

          return (
            <article
              className={`spot${unavailable ? ' unavailable' : ''}`}
              key={vacancy.id}
            >
              <div className="row align-items-center">
                <div className="col-md-5">
                  <h5 className="text-primary">{vacancy.company}</h5>
                  <span className="text-muted">{vacancy.address}</span>
                  {vacancy.description && (
                    <p className="text-muted mt-2 mb-0">{vacancy.description}</p>
                  )}
                </div>

                <div className="col-md-4">
                  <h5>Available Position (Capacity)</h5>
                  <span className="text-muted">
                    {positions.map((item) =>
                      `${item.position} (${item.capacity})`
                    ).join(', ') || 'No positions'}
                  </span>
                </div>

                <div className="col-md-3">
                  {unavailable ? (
                    <div className="bg-success text-white p-2 text-center">
                      Vacancies have been submitted
                    </div>
                  ) : (
                    <Link
                      className="btn btn-danger btn-lg btn-block"
                      to={`/job-vacancies/${vacancy.id}`}
                    >
                      Detail / Apply
                    </Link>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </Layout>
  )
}