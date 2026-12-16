import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import api, { getErrors } from '../api'

function normalize(value) {
  return (value || '').toLowerCase().replace(/[^a-z0-9]/g, '')
}

function SectionContent({ section }) {
  const fields = section.fields || []

  function value(...keys) {
    const field = fields.find((item) =>
      keys.some((key) =>
        normalize(item.slug) === normalize(key)
        || normalize(item.name) === normalize(key),
      ),
    )

    return field?.value || ''
  }

  function image(url, className = 'preview-image') {
  return url
    ? <img className={className} src={url} alt="" />
    : <div className="preview-about__image-placeholder">No image URL provided</div>
  }

  const template = normalize(section.template?.slug)

  if (template.includes('hero')) {
    return (
      <div className="preview-hero-section">
        <div className="preview-hero-section__content">
          <h2 className="preview-hero-section__title">
            {value('title', 'heading') || section.template.name}
          </h2>
          <p className="preview-hero-section__subtitle">
            {value('subtitle', 'description')}
          </p>
        </div>
        {image(value('background_image', 'image'))}
      </div>
    )
  }

  if (template.includes('about')) {
    return (
      <div className="preview-about">
        {image(value('image'), 'preview-about__image')}
        <div className="preview-about__body">
          <div className="preview-about__label">About</div>
          <h2 className="preview-about__heading">
            {value('heading', 'title')}
          </h2>
          <p className="preview-about__description">
            {value('description')}
          </p>
        </div>
      </div>
    )
  }

  if (template.includes('services')) {
    return (
      <div className="preview-services">
        <h2 className="preview-services__heading">
          {value('heading', 'title') || 'Our Services'}
        </h2>
        <div className="preview-services__grid">
          {[1, 2, 3].map((number) => (
            <div className="preview-service-card" key={number}>
              <div className="preview-service-card__icon">
                {value(`service_${number}_icon`)}
              </div>
              <div className="preview-service-card__name">
                {value(`service_${number}_name`)}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (template.includes('contact')) {
    return (
      <div className="preview-contact">
        <div className="preview-contact__left">
          <h2 className="preview-contact__title">
            {value('title') || 'Contact'}
          </h2>
          <div className="preview-contact__details">
            {value('email') && (
              <div className="preview-contact__detail">
                <span className="preview-contact__detail-value">
                  {value('email')}
                </span>
              </div>
            )}
            {value('phone') && (
              <div className="preview-contact__detail">
                <span className="preview-contact__detail-value">
                  {value('phone')}
                </span>
              </div>
            )}
          </div>
        </div>
        {image(value('map_image'))}
      </div>
    )
  }

  if (template.includes('footer')) {
    return (
      <footer className="preview-footer">
        <div className="preview-footer__top">
          {value('logo_url') && (
            <img
              src={value('logo_url')}
              alt="Logo"
              style={{ maxWidth: 160, maxHeight: 60, objectFit: 'contain' }}
            />
          )}

          <div className="preview-footer__socials">
            {value('instagram_link') && (
              <a
                className="preview-footer__social-link"
                href={value('instagram_link')}
              >
                Instagram
              </a>
            )}
            {value('facebook_link') && (
              <a
                className="preview-footer__social-link"
                href={value('facebook_link')}
              >
                Facebook
              </a>
            )}
          </div>
        </div>

        <div className="preview-footer__bottom">
          <span className="preview-footer__copyright">
            {value('copyright_text')}
          </span>
        </div>
      </footer>
    )
  }

  return (
    <div className="preview-text">
      {fields.map((field) => (
        <div key={field.id}>
          {field.type === 'image' && field.value
            ? <img className="preview-image" src={field.value} alt={field.name} />
            : <p>{field.value}</p>}
        </div>
      ))}
    </div>
  )
}

export default function PreviewPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [page, setPage] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    api.get(`/pages/${slug}`)
      .then(({ data }) => {
        if (cancelled) return
        setPage(data.data)
        document.title = `Preview: ${data.data.title} — WelBuilder`
      })
      .catch((requestError) => {
        if (cancelled) return
        setError(getErrors(requestError).general)

        if ([403, 404].includes(requestError.response?.status)) {
          navigate('/pages', { replace: true })
        }
      })

    return () => {
      cancelled = true
    }
  }, [slug, navigate])

  if (error) return <div className="preview-content">{error}</div>
  if (!page) return <div className="preview-content">Loading preview…</div>

  const sections = [...(page.sections || [])]
    .sort((a, b) => a.position - b.position)

  return (
    <div className="preview-layout">
      <header className="preview-topbar">
        <div className="preview-topbar__info">
          <span className="preview-topbar__badge">Preview</span>
          <span className="preview-topbar__title">{page.title}</span>
          <span className="preview-topbar__slug">/{page.slug}</span>
        </div>

        <Link
          to={`/pages/${slug}/builder`}
          className="btn btn--ghost btn--sm"
        >
          ← Back to Builder
        </Link>
      </header>

      <main className="preview-content">
        {sections.length
          ? sections.map((section, index) => (
              <article className="preview-section" key={section.id}>
                <div className="preview-section__label">
                  <span className="preview-section__num">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="preview-section__template-name">
                    {section.template?.slug}
                  </span>
                </div>
                <div className="preview-section__body">
                  <SectionContent section={section} />
                </div>
              </article>
            ))
          : <p>Page ini belum memiliki section.</p>}
      </main>
    </div>
  )
}