import { memo, useState, FormEvent } from 'react'
import { personalInfo, socialLinks } from '../../data/content'
import { CursorVariant } from '../../hooks/useCursor'

interface ContactProps {
  onCursorChange: (variant: CursorVariant) => void
}

type FormStatus = 'idle' | 'loading' | 'success' | 'error'

interface FormData {
  name: string
  email: string
  message: string
}

const Contact = memo(function Contact({ onCursorChange }: ContactProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  })
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: 'Portfolio <onboarding@resend.dev>',
          to: [import.meta.env.VITE_CONTACT_EMAIL || personalInfo.email],
          subject: `Nouveau message de ${formData.name} — Portfolio`,
          html: `
            <h2>Nouveau message depuis le portfolio</h2>
            <p><strong>Nom:</strong> ${formData.name}</p>
            <p><strong>Email:</strong> ${formData.email}</p>
            <p><strong>Message:</strong></p>
            <p>${formData.message.replace(/\n/g, '<br>')}</p>
          `
        })
      })

      if (response.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setStatus('idle'), 5000)
      } else {
        throw new Error('Failed to send message')
      }
    } catch (error) {
      setStatus('error')
      setErrorMessage('Une erreur est survenue. Veuillez réessayer.')
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'github':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        )
      case 'linkedin':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
          </svg>
        )
      case 'twitter':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <section className="contact-section section-dark" id="contact">
      <div className="container-sm">
        <header className="contact-header">
          <p className="contact-label">// ENSEMBLE CONSTRUISONS.</p>
          <h2 className="contact-title">CONTACT</h2>
        </header>

        <div className="contact-email-wrapper">
          <a 
            href={`mailto:${personalInfo.email}`}
            className="contact-email"
            onMouseEnter={() => onCursorChange('expanded')}
            onMouseLeave={() => onCursorChange('default')}
          >
            {personalInfo.email}
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-row">
            <div className="contact-form-group">
              <label className="contact-form-label" htmlFor="name">
                Nom
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="glass-input"
                placeholder="Votre nom"
                value={formData.name}
                onChange={handleInputChange}
                required
                onFocus={() => onCursorChange('expanded')}
                onBlur={() => onCursorChange('default')}
              />
            </div>
            <div className="contact-form-group">
              <label className="contact-form-label" htmlFor="email">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="glass-input"
                placeholder="votre@email.com"
                value={formData.email}
                onChange={handleInputChange}
                required
                onFocus={() => onCursorChange('expanded')}
                onBlur={() => onCursorChange('default')}
              />
            </div>
          </div>

          <div className="contact-form-group">
            <label className="contact-form-label" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              className="glass-input contact-textarea"
              placeholder="Votre message..."
              value={formData.message}
              onChange={handleInputChange}
              required
              onFocus={() => onCursorChange('expanded')}
              onBlur={() => onCursorChange('default')}
            />
          </div>

          <button 
            type="submit" 
            className="contact-submit"
            disabled={status === 'loading'}
            onMouseEnter={() => onCursorChange('expanded')}
            onMouseLeave={() => onCursorChange('default')}
          >
            {status === 'loading' ? (
              <>
                <span className="loading-spinner" />
                Envoi en cours...
              </>
            ) : (
              <>
                Envoyer
                <span className="contact-submit-arrow">→</span>
              </>
            )}
          </button>

          {status === 'success' && (
            <p className="contact-status success">
              ✓ Message envoyé avec succès !
            </p>
          )}

          {status === 'error' && (
            <p className="contact-status error">
              ✕ {errorMessage}
            </p>
          )}
        </form>

        <div className="contact-socials">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              className="contact-social-link glass-pill"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              onMouseEnter={() => onCursorChange('expanded')}
              onMouseLeave={() => onCursorChange('default')}
            >
              {getSocialIcon(social.icon)}
              <span style={{ marginLeft: '0.5rem' }}>{social.name}</span>
            </a>
          ))}
        </div>

        <footer className="contact-footer">
          <p className="contact-footer-text">
            © {new Date().getFullYear()} {personalInfo.firstName} {personalInfo.lastName}. 
            Designer avec précision.
          </p>
        </footer>
      </div>
    </section>
  )
})

export default Contact
