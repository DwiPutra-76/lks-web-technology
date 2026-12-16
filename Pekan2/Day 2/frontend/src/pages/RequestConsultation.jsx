import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'
import Layout from '../Layout'

function Question({ id, label, placeholder, has, setHas, text, setText }) {
  return (
    <div className="row mb-4">
      <div className="col-md-6">
        <div className="form-group">
          <div className="d-flex align-items-center mb-3">
            <label htmlFor={id} className="mr-3 mb-0">{label}</label>
            <select className="form-control-sm" value={has} onChange={(e) => setHas(e.target.value)}>
              <option value="yes">Yes, I have</option>
              <option value="no">No</option>
            </select>
          </div>
          {has === 'yes' && (
            <textarea id={id} className="form-control" rows="10" placeholder={placeholder}
                      value={text} onChange={(e) => setText(e.target.value)} />
          )}
        </div>
      </div>
    </div>
  )
}

export default function RequestConsultation() {
  const [hasDisease, setHasDisease] = useState('yes')
  const [disease, setDisease] = useState('')
  const [hasSymptoms, setHasSymptoms] = useState('no')
  const [symptoms, setSymptoms] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await api.post('/consultations', {
        disease_history: hasDisease === 'yes' ? disease : '',
        current_symptoms: hasSymptoms === 'yes' ? symptoms : '',
      })
      alert(data.message) // dari API
    } catch (err) {
      alert(err.response?.data?.message ?? 'Request failed')
    }
    navigate('/dashboard')
  }

  return (
    <Layout title="Request Consultation">
      <form onSubmit={submit}>
        <Question id="disease-history" label="Do you have disease history ?" placeholder="Describe your disease history"
                  has={hasDisease} setHas={setHasDisease} text={disease} setText={setDisease} />
        <Question id="current-symptoms" label="Do you have symptoms now ?" placeholder="Describe your current symptoms"
                  has={hasSymptoms} setHas={setHasSymptoms} text={symptoms} setText={setSymptoms} />
        <button className="btn btn-primary">Send Request</button>
      </form>
    </Layout>
  )
}