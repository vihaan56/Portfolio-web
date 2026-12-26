import { useId, useRef, useState } from 'react'
import { Copy, Check, AlertCircle, Send } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import Chapter from './Chapter'

const INITIAL_VALUES = { name: '', email: '', message: '' }

function validateField(name, value) {
  const trimmed = value.trim()
  if (name === 'name') {
    if (!trimmed) return 'Please enter your name.'
    if (trimmed.length < 2) return 'Name should be at least 2 characters.'
  }
  if (name === 'email') {
    if (!trimmed) return 'Please enter your email address.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address (for example, name@domain.com).'
    }
  }
  if (name === 'message') {
    if (!trimmed) return 'Please write a short message.'
    if (trimmed.length < 10) return 'Message should be at least 10 characters.'
  }
  return ''
}

export default function Contact({ onNotify }) {
  const formId = useId()
  const [values, setValues] = useState(INITIAL_VALUES)
  const [touched, setTouched] = useState({ name: false, email: false, message: false })
  const [errors, setErrors] = useState({ name: '', email: '', message: '' })
  const [statusMessage, setStatusMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const messageRef = useRef(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
    }
    if (statusMessage) setStatusMessage('')
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const nextErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      message: validateField('message', values.message),
    }

    setTouched({ name: true, email: true, message: true })
    setErrors(nextErrors)

    if (nextErrors.name) {
      nameRef.current?.focus()
      return
    }
    if (nextErrors.email) {
      emailRef.current?.focus()
      return
    }
    if (nextErrors.message) {
      messageRef.current?.focus()
      return
    }

    if (PROFILE.emailPlaceholder) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${values.name.trim()}`)
      const body = encodeURIComponent(
        `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
      )
      window.location.href = `mailto:${PROFILE.emailPlaceholder}?subject=${subject}&body=${body}`
      setStatusMessage('Opening your default email client with your drafted message.')
      return
    }

    setStatusMessage(
      'Your draft is ready. Use Copy Draft to take it with you.'
    )
  }

  const handleCopyDraft = async () => {
    const draft = `From: ${values.name.trim() || 'Visitor'} (${values.email.trim() || 'no email'})\n\n${values.message.trim()}`
    try {
      await navigator.clipboard.writeText(draft)
      setCopied(true)
      onNotify?.('Draft message copied to clipboard.')
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      onNotify?.('Clipboard access unavailable in this browser.')
    }
  }

  return <Chapter id="contact" number="06" title="Contact">
    <h3>Let's build<span>.</span></h3>
    <p>I'm open to software engineering internships, AI collaborations and full-stack projects.</p>
    <div className="switches">
      <a className="action-line" href={PROFILE.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
      {PROFILE.linkedinUrl && <a className="action-line" href={PROFILE.linkedinUrl}>LinkedIn ↗</a>}
      {PROFILE.emailPlaceholder && <a className="action-line" href={'mailto:'+PROFILE.emailPlaceholder}>Email ↗</a>}
    </div>
    <details className="composer">
      <summary id={formId+'-title'}>Draft a message</summary>
          <form
            className="contact-form"
            aria-labelledby={`${formId}-title`}
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="form-field">
              <label htmlFor={`${formId}-name`}>
                Name <span aria-hidden="true">*</span>
              </label>
              <input
                ref={nameRef}
                id={`${formId}-name`}
                name="name"
                type="text"
                autoComplete="name"
                enterKeyHint="next"
                required
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={touched.name && Boolean(errors.name)}
                aria-describedby={errors.name ? `${formId}-name-err` : undefined}
                placeholder="Your full name"
              />
              {touched.name && errors.name && (
                <p id={`${formId}-name-err`} className="field-error">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor={`${formId}-email`}>
                Email <span aria-hidden="true">*</span>
              </label>
              <input
                ref={emailRef}
                id={`${formId}-email`}
                name="email"
                type="email"
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                required
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={touched.email && Boolean(errors.email)}
                aria-describedby={errors.email ? `${formId}-email-err` : undefined}
                placeholder="you@company.com"
              />
              {touched.email && errors.email && (
                <p id={`${formId}-email-err`} className="field-error">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor={`${formId}-message`}>
                Message <span aria-hidden="true">*</span>
              </label>
              <textarea
                ref={messageRef}
                id={`${formId}-message`}
                name="message"
                rows={4}
                enterKeyHint="send"
                required
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={touched.message && Boolean(errors.message)}
                aria-describedby={errors.message ? `${formId}-message-err` : undefined}
                placeholder="Tell me about your project, role, or idea..."
              />
              {touched.message && errors.message && (
                <p id={`${formId}-message-err`} className="field-error">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary">
                <Send size={15} aria-hidden="true" />
                <span>Validate &amp; Prepare Message</span>
              </button>

              {values.message.trim().length > 0 && (
                <button type="button" className="btn-secondary" onClick={handleCopyDraft}>
                  {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  <span>{copied ? 'Copied' : 'Copy Draft'}</span>
                </button>
              )}
            </div>

            <div className="form-status-region" role="status" aria-live="polite">
              {statusMessage && <p className="form-notice">{statusMessage}</p>}
            </div>

            <p className="form-honesty-note">
              {PROFILE.emailPlaceholder ? 'Opens your email app.' : 'Copy your draft to use in a message. This form does not send email.'}
            </p>
          </form>
    </details>
  </Chapter>
}
