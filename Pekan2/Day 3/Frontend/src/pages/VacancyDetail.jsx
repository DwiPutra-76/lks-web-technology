import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Layout from '../Layout'
import api from '../api'

export default function VacancyDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [vacancy, setVacancy] = useState(null)
  const [selectedPositions, setSelectedPositions] = useState([])
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    api.get(`/job_vacancies/${id}`)
      .then(({ data }) => setVacancy(data.vacancy))
      .catch((err) => {
        setError(err.response?.data?.message || 'Unable to load job vacancy')
      })
  }, [id])

  function togglePosition(positionId) {
    setSelectedPositions((current) => (
      current.includes(positionId)
        ? current.filter((item) => item !== positionId)
        : [...current, positionId]
    ))
  }

  async function submitApplication(event) {
    event.preventDefault()
    setError('')

    if (selectedPositions.length === 0) {
      setError('Please select at least one available position.')
      return
    }

    setLoading(true)
    try {
      const { data } = await api.post('/applications', {
        vacancy_id: vacancy.id,
        positions: selectedPositions,
        notes,
      })

      window.alert(data.message || 'Applying for job successful')
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(
        err.response?.data?.message ||
        Object.values(err.response?.data?.errors || {}).flat().join(' ') ||
        'Job application failed'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout
      title={vacancy?.company || 'Job Vacancy'}
      subtitle={vacancy?.address}
    >
      {error && <div className="alert alert-danger">{error}</div>}
      {!vacancy && !error && <p>Loading…</p>}

      {vacancy && (
        <form onSubmit={submitApplication}>
          <div className="row mb-3">
            <div className="col-md-12">
              <div className="form-group">
                <h3>Description</h3>
                {vacancy.description || '-'}
              </div>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-12">
              <div className="form-group">
                <h3>Select position</h3>

                <div className="table-responsive">
                  <table className="table table-bordered table-hover table-striped">
                    <thead>
                      <tr>
                        <th width="1">#</th>
                        <th>Position</th>
                        <th>Capacity</th>
                        <th>Application / Max</th>
                      </tr>
                    </thead>

                    <tbody>
                      {(vacancy.available_position || []).map((position) => {
                        const full =
                          Number(position.applied_count || 0) >=
                          Number(position.apply_capacity)

                        return (
                          <tr
                            key={position.id}
                            className={full ? 'table-warning' : ''}
                          >
                            <td>
                              <input
                                type="checkbox"
                                disabled={full}
                                checked={selectedPositions.includes(position.id)}
                                onChange={() => togglePosition(position.id)}
                              />
                            </td>
                            <td>{position.position}</td>
                            <td>{position.capacity}</td>
                            <td>
                              {position.applied_count || 0}/{position.apply_capacity}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="col-md-12">
              <div className="form-group">
                <label htmlFor="company-notes">Notes for Company</label>
                <textarea
                  id="company-notes"
                  className="form-control"
                  rows="6"
                  placeholder="Explain why you should be accepted"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                />
              </div>
            </div>
          </div>

          <button
            className="btn btn-primary btn-lg"
            disabled={loading || selectedPositions.length === 0}
          >
            {loading ? 'Applying…' : 'Apply for this job'}
          </button>
        </form>
      )}
    </Layout>
  )
}