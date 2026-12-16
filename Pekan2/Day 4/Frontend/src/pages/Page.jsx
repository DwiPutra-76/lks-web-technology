import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api, { getErrors } from '../api'
import Navbar from '../components/Navbar'

const emptyForm = { title: '', slug: '', summary: '' }

function makeSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export default function Page() {
  const [pages, setPages] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [slugEdited, setSlugEdited] = useState(false)
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [loading, setLoading] = useState(true)

  async function loadPages() {
    try {
      const { data } = await api.get('/pages')
      setPages(data.data.pages || [])
      setErrors({})
    } catch (error) {
      setErrors(getErrors(error))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    document.title = 'Pages — WelBuilder'

    const timer = window.setTimeout(loadPages, 0)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    function onKeyDown(event) {
      if (event.altKey && event.key.toLowerCase() === 'n') {
        event.preventDefault()
        openNew()
      }

      if (event.key === 'Escape') setModalOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  function openNew() {
    setEditing(null)
    setForm(emptyForm)
    setErrors({})
    setSlugEdited(false)
    setModalOpen(true)
  }

  function openEdit(page) {
    setEditing(page)
    setForm({
      title: page.title,
      slug: page.slug,
      summary: page.summary || '',
    })
    setErrors({})
    setSlugEdited(true)
    setModalOpen(true)
  }

  function changeField(event) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
      ...(name === 'title' && !slugEdited
        ? { slug: makeSlug(value) }
        : {}),
    }))
  }

  async function savePage(event) {
    event.preventDefault()
    setBusy(true)
    setErrors({})

    try {
      if (editing) {
        await api.put(`/pages/${editing.slug}`, form)
      } else {
        await api.post('/pages', form)
      }

      setModalOpen(false)
      await loadPages()
    } catch (error) {
      setErrors(getErrors(error))
    } finally {
      setBusy(false)
    }
  }

  async function deletePage(page) {
    if (!window.confirm(`Hapus halaman "${page.title}"?`)) return

    try {
      await api.delete(`/pages/${page.slug}`)
      setPages((current) => current.filter((item) => item.id !== page.id))
    } catch (error) {
      window.alert(getErrors(error).general)
    }
  }

  return (
    <div className="app-layout">
      <Navbar />

      <main className="app-main">
        <div className="page-container">
          <header className="page-header">
            <div className="page-header__left">
              <h1 className="page-title">My Pages</h1>
              <p className="page-subtitle">
                {pages.length} pages · manage your web content
              </p>
            </div>

            <button className="btn btn--primary" onClick={openNew}>
              + New Page <span className="kbd">Alt+N</span>
            </button>
          </header>

          {errors.general && !modalOpen && (
            <p className="form-error">{errors.general}</p>
          )}

          {loading ? (
            <p>Loading pages…</p>
          ) : (
            <div className="pages-grid">
              {pages.map((page) => (
                <article className="page-item" key={page.id}>
                  <div className="page-item__info">
                    <span className="page-item__title">
                      <Link to={`/pages/${page.slug}/builder`}>
                        {page.title}
                      </Link>
                      <span className="page-item__title-arrow">→</span>
                    </span>

                    <div className="page-item__meta">
                      <span className="page-item__slug">/{page.slug}</span>
                      {page.summary && (
                        <span className="page-item__summary">
                          {page.summary}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="page-item__actions">
                    <Link
                      to={`/pages/${page.slug}/builder`}
                      className="btn btn--ghost btn--sm"
                    >
                      Build
                    </Link>
                    <button
                      className="btn btn--ghost btn--sm"
                      onClick={() => openEdit(page)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn--danger btn--sm"
                      onClick={() => deletePage(page)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}

              {!pages.length && (
                <p>Belum ada halaman. Klik “New Page” untuk membuat halaman.</p>
              )}
            </div>
          )}
        </div>
      </main>

      {modalOpen && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setModalOpen(false)
          }}
        >
          <form
            className="modal"
            onSubmit={savePage}
            role="dialog"
            aria-modal="true"
          >
            <header className="modal__header">
              <h2 className="modal__title">
                {editing ? 'Edit Page' : 'New Page'}
              </h2>
              <button
                className="modal__close"
                type="button"
                onClick={() => setModalOpen(false)}
              >
                ×
              </button>
            </header>

            <div className="modal__body">
              {errors.general && (
                <p className="form-error">{errors.general}</p>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="page-title">Title</label>
                <input
                  className="form-input"
                  id="page-title"
                  name="title"
                  value={form.title}
                  onChange={changeField}
                />
                {errors.title && (
                  <span className="form-error">{errors.title}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="page-slug">Slug</label>
                <input
                  className="form-input"
                  id="page-slug"
                  name="slug"
                  value={form.slug}
                  onChange={(event) => {
                    setSlugEdited(true)
                    changeField(event)
                  }}
                />
                <span className="form-hint">
                  Auto-generated from title. Lowercase, no spaces.
                </span>
                {errors.slug && (
                  <span className="form-error">{errors.slug}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="page-summary">
                  Summary <span className="form-hint">(optional)</span>
                </label>
                <textarea
                  className="form-input"
                  id="page-summary"
                  name="summary"
                  value={form.summary}
                  onChange={changeField}
                />
                {errors.summary && (
                  <span className="form-error">{errors.summary}</span>
                )}
              </div>
            </div>

            <footer className="modal__footer">
              <button
                className="btn btn--ghost"
                type="button"
                onClick={() => setModalOpen(false)}
              >
                Cancel
              </button>
              <button className="btn btn--primary" disabled={busy}>
                {busy ? 'Saving…' : 'Save Page'}
              </button>
            </footer>
          </form>
        </div>
      )}
    </div>
  )
}