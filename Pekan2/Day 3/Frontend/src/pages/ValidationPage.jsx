import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../Layout'
import api from '../api'


export default function ValidationPage() {
    const [category, setCategory] = useState('')
    const [hasExperience, setHasExperience] = useState('yes')
    const [position, setPosition] = useState('')
    const [experience, setExperience] = useState('')
    const [reason, setReason] = useState('')
    const [categories, setCategories] = useState([])
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
      api.get('/job_categories')
        .then(({ data }) => setCategories(data.categories || []))
        .catch((err) => {
          setError(err.response?.data?.message || 'Unable to load job categories')
        })
    }, [])

  async function submit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const { data } = await api.post('/validations', {
        job_category_id: category,
        job_position: position,
        work_experience: hasExperience === 'yes' ? experience : '',
        reason_accepted: reason,
      })

      window.alert(data.message || 'Request data validation sent successful')
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(
        err.response?.data?.message ||
        Object.values(err.response?.data?.errors || {}).flat().join(' ') ||
        'Request data validation failed'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout title="Request Data Validation" guest={false}>
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={submit}>
        <div className="row mb-4">
          <div className="col-md-6">
            <div className="form-group">
              <div className="d-flex align-items-center mb-3">
                <label className="mr-3 mb-0" htmlFor="job-category">Job Category</label>
                <select
                  id="job-category"
                  className="form-control-sm"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  required
                >
                  <option value="" disabled>Select category</option>
                  {categories.map((item) => (
                    <option value={item.id} key={item.id}>
                        {item.job_category}
                    </option>
                    ))}
                </select>
              </div>

              {category && (
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Job position separate with , (comma)"
                  value={position}
                  onChange={(event) => setPosition(event.target.value)}
                />
              )}
            </div>
          </div>

          <div className="col-md-6">
            <div className="form-group">
              <div className="d-flex align-items-center mb-3">
                <label className="mr-3 mb-0" htmlFor="experience-choice">
                  Work Experiences ?
                </label>
                <select
                  id="experience-choice"
                  className="form-control-sm"
                  value={hasExperience}
                  onChange={(event) => setHasExperience(event.target.value)}
                >
                  <option value="yes">Yes, I have</option>
                  <option value="no">No</option>
                </select>
              </div>

              {hasExperience === 'yes' && (
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Describe your work experiences"
                  value={experience}
                  onChange={(event) => setExperience(event.target.value)}
                />
              )}
            </div>
          </div>

          <div className="col-md-12">
            <div className="form-group">
              <label htmlFor="reason">Reason Accepted</label>
              <textarea
                id="reason"
                className="form-control"
                rows="6"
                placeholder="Explain why you should be accepted"
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                required
              />
            </div>
          </div>
        </div>

        <button
          className="btn btn-primary"
          disabled={loading || !reason.trim()}
        >
          {loading ? 'Sending…' : 'Send Request'}
        </button>
      </form>
    </Layout>
  )
}