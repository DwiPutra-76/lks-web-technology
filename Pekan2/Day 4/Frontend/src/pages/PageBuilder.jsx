import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import api, { getErrors } from '../api'
import Navbar from '../components/Navbar'

function formatLabel(value) {
  return (value || '')
    .replace(/[_-]/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase())
}

export default function PageBuilder() {
  const { slug } = useParams()
  const navigate = useNavigate()

  const [page, setPage] = useState(null)
  const [templates, setTemplates] = useState([])
  const [openId, setOpenId] = useState(null)
  const [draft, setDraft] = useState({})
  const [adding, setAdding] = useState(false)
  const [templateId, setTemplateId] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [dragId, setDragId] = useState(null)

  const load = useCallback(async () => {
    try {
      const [pageResponse, templateResponse] = await Promise.all([
        api.get(`/pages/${slug}`),
        api.get('/templates'),
      ])

      setPage(pageResponse.data.data)
      setTemplates(templateResponse.data.data.templates || [])
      setError('')
    } catch (requestError) {
      if ([403, 404].includes(requestError.response?.status)) {
        navigate('/pages', { replace: true })
      } else {
        setError(getErrors(requestError).general)
      }
    }
  }, [slug, navigate])

  useEffect(() => {
    document.title = 'Page Builder — WelBuilder'

    const timer = window.setTimeout(load, 0)
    return () => window.clearTimeout(timer)
  }, [load])

  useEffect(() => {
    function onKeyDown(event) {
      if (event.altKey && event.key.toLowerCase() === 's') {
        event.preventDefault()
        setAdding(true)
      }

      if (event.key === 'Escape') {
        setAdding(false)
        setOpenId(null)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  if (!page) {
    return (
      <div className="app-layout">
        <Navbar />
        <main className="app-main page-container">
          {error || 'Loading page…'}
        </main>
      </div>
    )
  }

  const sections = [...(page.sections || [])]
    .sort((a, b) => a.position - b.position)

  function toggleSection(section) {
    if (openId === section.id) {
      setOpenId(null)
      return
    }

    setDraft(
      Object.fromEntries(
        section.fields.map((field) => [
          field.id,
          field.value ?? '',
        ]),
      ),
    )
    setOpenId(section.id)
  }

  async function saveFields(section) {
    setBusy(true)
    setError('')

    try {
      await api.put(`/pages/${slug}/sections/${section.id}/fields`, {
        fields: section.fields.map((field) => ({
          field_id: field.id,
          value: draft[field.id] ?? '',
        })),
      })

      await load()
      setOpenId(null)
    } catch (requestError) {
      setError(getErrors(requestError).general)
    } finally {
      setBusy(false)
    }
  }

  async function addSection(event) {
    event.preventDefault()
    if (!templateId) return

    setBusy(true)
    setError('')

    try {
      await api.post(`/pages/${slug}/sections`, {
        template_id: Number(templateId),
        position: sections.length + 1,
      })

      setTemplateId('')
      setAdding(false)
      await load()
    } catch (requestError) {
      setError(getErrors(requestError).general)
    } finally {
      setBusy(false)
    }
  }

  async function removeSection(section) {
    if (!window.confirm(`Remove "${section.template.name}" from this page?`)) {
      return
    }

    try {
      await api.delete(`/pages/${slug}/sections/${section.id}`)
      await load()
    } catch (requestError) {
      setError(getErrors(requestError).general)
    }
  }

  async function reorderSections(targetId) {
    if (dragId === null || dragId === targetId) return

    const reordered = [...sections]
    const from = reordered.findIndex((section) => section.id === dragId)
    const to = reordered.findIndex((section) => section.id === targetId)

    if (from < 0 || to < 0) return

    const [moved] = reordered.splice(from, 1)
    reordered.splice(to, 0, moved)
    setDragId(null)

    try {
      await api.put(`/pages/${slug}/sections/reorder`, {
        sections: reordered.map((section) => section.id),
      })
      await load()
    } catch (requestError) {
      setError(getErrors(requestError).general)
    }
  }

  return (
    <div className="app-layout">
      <Navbar />

      <main className="app-main">
        <div className="builder-layout">
          <div className="builder-main">
            <header className="builder-toolbar">
              <div className="builder-toolbar__left">
                <div className="builder-breadcrumb">
                  <Link to="/pages">Pages</Link>
                  <span>→</span>
                  <span>{page.title}</span>
                  <span className="page-item__slug">/{page.slug}</span>
                </div>
                <div className="builder-toolbar__divider" />
                <span className="tag">{sections.length} sections</span>
              </div>

              <div className="navbar__actions">
                <button
                  className="btn btn--primary btn--sm"
                  type="button"
                  onClick={() => setAdding(true)}
                >
                  + Add Section <span className="kbd">Alt+S</span>
                </button>
                <Link
                  to={`/pages/${slug}/preview`}
                  className="btn btn--ghost btn--sm"
                >
                  Preview
                </Link>
              </div>
            </header>

            <div className="builder-canvas">
              {error && <p className="form-error">{error}</p>}

              {sections.map((section, index) => (
                <article
                  className={`field-editor ${openId === section.id ? 'field-editor--open' : ''}`}
                  key={section.id}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={() => reorderSections(section.id)}
                >
                  <header
                    className="field-editor__header"
                    draggable
                    onDragStart={() => setDragId(section.id)}
                    onClick={() => toggleSection(section)}
                  >
                    <div>
                      <div className="field-editor__title">
                        <span className="tag">
                          {String(index + 1).padStart(2, '0')}
                        </span>{' '}
                        {section.template.name}
                      </div>
                      <div className="field-editor__meta">
                        template: {section.template.slug} ·{' '}
                        {section.fields.length} fields
                      </div>
                    </div>

                    <div className="field-editor__toggle">
                      <button
                        className="btn btn--danger btn--sm"
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation()
                          removeSection(section)
                        }}
                      >
                        Remove
                      </button>
                      <span>
                        {openId === section.id ? 'Collapse' : 'Expand'}
                      </span>
                    </div>
                  </header>

                  {openId === section.id && (
                    <>
                      <div className="field-editor__body">
                        {section.fields.map((field) => (
                          <div className="form-group" key={field.id}>
                            <label
                              className="form-label"
                              htmlFor={`field-${field.id}`}
                            >
                              {formatLabel(field.name)}
                            </label>
                            <input
                              className="form-input"
                              id={`field-${field.id}`}
                              type={field.type === 'image' ? 'url' : 'text'}
                              placeholder={
                                field.type === 'image'
                                  ? 'https://example.com/image.jpg'
                                  : ''
                              }
                              value={draft[field.id] ?? ''}
                              onChange={(event) =>
                                setDraft({
                                  ...draft,
                                  [field.id]: event.target.value,
                                })
                              }
                            />
                          </div>
                        ))}
                      </div>

                      <footer className="field-editor__footer">
                        <div className="shortcuts-hint">
                          <span className="kbd">Esc</span> to close
                        </div>
                        <div className="field-editor__footer-actions">
                          <button
                            className="btn btn--ghost btn--sm"
                            type="button"
                            onClick={() => setOpenId(null)}
                          >
                            Discard
                          </button>
                          <button
                            className="btn btn--primary btn--sm"
                            type="button"
                            disabled={busy}
                            onClick={() => saveFields(section)}
                          >
                            {busy ? 'Saving…' : 'Save'}
                          </button>
                        </div>
                      </footer>
                    </>
                  )}
                </article>
              ))}

              {adding && (
                <section className="add-section-panel">
                  <header className="add-section-panel__header">
                    <span className="add-section-panel__title">
                      Add Section
                    </span>
                    <button
                      className="btn btn--ghost btn--sm btn--icon"
                      type="button"
                      onClick={() => setAdding(false)}
                    >
                      ×
                    </button>
                  </header>

                  <form className="form-wrap" onSubmit={addSection}>
                    <div className="form-group">
                      <label className="form-label" htmlFor="section-template">
                        Section Template
                      </label>
                      <select
                        className="form-input"
                        id="section-template"
                        value={templateId}
                        onChange={(event) => setTemplateId(event.target.value)}
                        required
                      >
                        <option value="">Choose a template</option>
                        {templates.map((template) => (
                          <option key={template.id} value={template.id}>
                            {template.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      className="btn btn--primary"
                      type="submit"
                      disabled={busy}
                    >
                      {busy ? 'Adding…' : 'Add'}
                    </button>
                  </form>
                </section>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}