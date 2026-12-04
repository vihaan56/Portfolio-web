import { useId, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Github,
  Linkedin,
  ArrowUpRight,
  Copy,
  Check,
  AlertCircle,
  Send,
} from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import MagneticButton from './MagneticButton'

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
      'Form validated! No backend or email service is connected yet — replace emailPlaceholder in src/data/portfolio.js or use "Copy Message" below.'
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

  const handleEmailClick = () => {
    if (PROFILE.emailPlaceholder) {
      window.location.href = `mailto:${PROFILE.emailPlaceholder}`
      return
    }
    onNotify?.(
      `Email is a placeholder (${PROFILE.emailPlaceholderDisplay}) — update emailPlaceholder in src/data/portfolio.js.`
    )
  }

  const handleLinkedInClick = () => {
    if (PROFILE.linkedinUrl) {
      window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer')
      return
    }
    onNotify?.('LinkedIn URL is a placeholder — update linkedinUrl in src/data/portfolio.js.')
  }

  return (
    <section className="section-pad contact-section" id="contact" aria-labelledby="contact-heading">
      <SectionHeading
        number="06"
        eyebrow="GET IN TOUCH"
        title={
          <span id="contact-heading">
            Have an idea?{' '}
            <span className="gradient-text">Let&apos;s build something amazing together.</span>
          </span>
        }
        subtitle="Open to software engineering internships, AI/ML collaborations, and full-stack product opportunities."
      />

      <div className="contact-grid">
        <motion.div
          className="glass-card contact-info-card"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="card-micro-label">DIRECT CHANNELS</span>
          <h3>Connect with Vihaan</h3>
          <p className="contact-lead">
            Whether you are recruiting for engineering roles, exploring an AI/ML build, or want to collaborate on a web product, feel free to reach out.
          </p>

          <div className="contact-cta-wrap">
            <MagneticButton>
              <button type="button" className="btn-primary" onClick={handleEmailClick}>
                <Mail size={17} aria-hidden="true" />
                <span>
                  {PROFILE.emailPlaceholder ? PROFILE.emailPlaceholder : 'Email (Placeholder)'}
                </span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </MagneticButton>
          </div>

          <ul className="contact-channel-list">
            <li>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-row"
              >
                <div className="channel-left">
                  <Github size={18} aria-hidden="true" />
                  <div>
                    <strong>GitHub</strong>
                    <span>github.com/{PROFILE.githubUsername}</span>
                  </div>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>

            <li>
              <button type="button" onClick={handleLinkedInClick} className="channel-row">
                <div className="channel-left">
                  <Linkedin size={18} aria-hidden="true" />
                  <div>
                    <strong>LinkedIn</strong>
                    <span>
                      {PROFILE.linkedinUrl
                        ? PROFILE.linkedinUrl
                        : 'Placeholder — add LinkedIn profile URL'}
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </li>

            <li>
              <button type="button" onClick={handleEmailClick} className="channel-row">
                <div className="channel-left">
                  <Mail size={18} aria-hidden="true" />
                  <div>
                    <strong>Email</strong>
                    <span>
                      {PROFILE.emailPlaceholder || `${PROFILE.emailPlaceholderDisplay} (Placeholder)`}
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </li>
          </ul>
        </motion.div>

        <motion.div
          className="glass-card contact-form-card"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          <span className="card-micro-label">MESSAGE COMPOSER</span>
          <h3 id={`${formId}-title`}>Send a Note</h3>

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
              Static frontend preview: connect Formspree, EmailJS, or your backend endpoint before production launch.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
