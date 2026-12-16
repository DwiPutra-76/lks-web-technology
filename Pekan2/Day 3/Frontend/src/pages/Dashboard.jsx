import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../Layout'
import api from '../api'

function statusBadge(status) {
  const classes = {
    pending: 'badge-info',
    accepted: 'badge-success',
    rejected: 'badge-danger',
    declined: 'badge-danger',
  }

  return (
    <span className={`badge ${classes[status] || 'badge-secondary'}`}>
      {status || '-'}
    </span>
  )
}

export default function Dashboard() {
  const [validation, setValidation] = useState(null)
  const [applications, setApplications] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [validationResponse, applicationResponse] = await Promise.all([
          api.get('/validations'),
          api.get('/applications'),
        ])

        setValidation(validationResponse.data.validation)
        setApplications(applicationResponse.data.vacancies || [])
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load dashboard')
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [])

  const accepted = validation?.status === 'accepted'

  return (
    <Layout title="Dashboard">
      {error && <div className="alert alert-danger">{error}</div>}
      {loading ? <p>Loading…</p> : (
        <>
          <section className="validation-section mb-5">
            <div className="section-header mb-3">
              <h4 className="section-title text-muted">My Data Validation</h4>
            </div>

            <div className="row">
              <div className="col-md-4">
                <div className="card card-default">
                  <div className="card-header">
                    <h5 className="mb-0">Data Validation</h5>
                  </div>

                  {!validation ? (
                    <div className="card-body">
                      <Link
                        to="/validations/create"
                        className="btn btn-primary btn-block"
                      >
                        + Request validation
                      </Link>
                    </div>
                  ) : (
                    <div className="card-body p-0">
                      <table className="table table-striped mb-0">
                        <tbody>
                          <tr>
                            <th>Status</th>
                            <td>{statusBadge(validation.status)}</td>
                          </tr>
                          <tr>
                            <th>Job Category</th>
                            <td className="text-muted">{validation.job_category_id || '-'}</td>
                          </tr>
                          <tr>
                            <th>Job Position</th>
                            <td className="text-muted">{validation.job_position || '-'}</td>
                          </tr>
                          <tr>
                            <th>Reason Accepted</th>
                            <td className="text-muted">{validation.reason_accepted || '-'}</td>
                          </tr>
                          <tr>
                            <th>Validator</th>
                            <td className="text-muted">{validation.validator?.name || '-'}</td>
                          </tr>
                          <tr>
                            <th>Validator Notes</th>
                            <td className="text-muted">{validation.validator_notes || '-'}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          <section className="validation-section mb-5">
            <div className="section-header mb-3">
              <div className="row align-items-center">
                <div className={accepted ? 'col-md-8' : 'col-md-12'}>
                  <h4 className="section-title text-muted">My Job Applications</h4>
                </div>

                {accepted && (
                  <div className="col-md-4">
                    <Link
                      to="/job-vacancies"
                      className="btn btn-primary btn-lg btn-block"
                    >
                      + Add Job Applications
                    </Link>
                  </div>
                )}
              </div>
            </div>

            <div className="section-body">
              <div className="row mb-4">
                {!accepted ? (
                  <div className="col-md-12">
                    <div className="alert alert-warning">
                      Your validation must be approved by validator to applying job.
                    </div>
                  </div>
                ) : applications.length === 0 ? (
                  <div className="col-md-12">
                    <p className="text-muted">You have no job applications yet.</p>
                  </div>
                ) : applications.map((application) => (
                  <div className="col-md-6 mb-4" key={application.id}>
                    <div className="card card-default">
                      <div className="card-header border-0">
                        <h5 className="mb-0">{application.company}</h5>
                      </div>

                      <div className="card-body p-0">
                        <table className="table table-striped mb-0">
                          <tbody>
                            <tr>
                              <th>Address</th>
                              <td className="text-muted">{application.address}</td>
                            </tr>
                            <tr>
                              <th>Position</th>
                              <td className="text-muted">
                                <ul className="mb-0">
                                  {(application.position || []).map((item, index) => (
                                    <li key={`${item.position}-${index}`}>
                                      {item.position} {statusBadge(item.apply_status)}
                                    </li>
                                  ))}
                                </ul>
                              </td>
                            </tr>
                            <tr>
                              <th>Apply Date</th>
                              <td className="text-muted">{application.apply_date || '-'}</td>
                            </tr>
                            <tr>
                              <th>Notes</th>
                              <td className="text-muted">{application.notes || '-'}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </Layout>
  )
}