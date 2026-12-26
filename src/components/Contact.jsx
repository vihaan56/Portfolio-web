import { useEffect, useId, useRef, useState } from 'react'
import { Copy, Check, AlertCircle, Send } from 'lucide-react'
import SocialLinks from './SocialLinks'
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
  const [available,setAvailable]=useState(null)
  useEffect(()=>{
    const controller=new AbortController()
    fetch('/api/contact',{signal:controller.signal})
      .then(response=>response.json())
      .then(data=>setAvailable(data.available===true))
      .catch(()=>{if(!controller.signal.aborted) setAvailable(false)})
    return ()=>controller.abort()
  },[])
  const formId = useId()
  const [values, setValues] = useState(INITIAL_VALUES)
  const [touched, setTouched] = useState({ name: false, email: false, message: false })
  const [errors, setErrors] = useState({ name: '', email: '', message: '' })
  const [statusMessage, setStatusMessage] = useState('')
  const [sending,setSending] = useState(false)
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

  const handleSubmit = async (e) => {
    e.preventDefault()
    if(sending || !available) return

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

    const website = e.currentTarget.elements.website.value
    setSending(true)
    setStatusMessage('Sending…')
    try {
      const response = await fetch('/api/contact', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...values, website}),
        signal:AbortSignal.timeout(15000),
      })
      if(response.status!==202 || !(await response.json()).accepted) throw new Error()
      setStatusMessage('Thank you. Your message was accepted for delivery.')
      setValues(INITIAL_VALUES)
      setTouched({name:false,email:false,message:false})
    } catch {
      setStatusMessage('Sending could not be confirmed. Your message is still in the form. Copy it or try again later.')
    } finally {
      setSending(false)
    }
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

  return <Chapter id="contact" number="07" title="Contact">
    <h3>Let's build<span>.</span></h3>
    <p>Have a project or opportunity in mind? Send me a message.</p>
    <div className="composer">
          <form
            className="contact-form"
            aria-label="Send Vihaan a message"
            onSubmit={handleSubmit}
            noValidate
          >
            <input type="text" name="website" hidden tabIndex={-1} autoComplete="off"/>
            <div className="form-field">
              <label htmlFor={`${formId}-name`}>
                Name <span aria-hidden="true">*</span>
              </label>
              <input
                ref={nameRef}
                id={`${formId}-name`}
                name="name" maxLength={100} disabled={sending}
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
                name="email" maxLength={254} disabled={sending}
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
                name="message" maxLength={4000} disabled={sending}
                rows={3}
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
              <button disabled={sending || !available} type="submit" className="btn-primary">
                <Send size={15} aria-hidden="true" />
                <span>{sending ? 'Sending…' : 'Send message'}</span>
              </button>

              {values.message.trim().length > 0 && (
                <button type="button" className="btn-secondary" onClick={handleCopyDraft}>
                  {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  <span>{copied ? 'Copied' : 'Copy Draft'}</span>
                </button>
              )}
            </div>

            <div className="form-status-region" role="status" aria-live="polite">
              {available===false && <p className="form-notice">Email is temporarily unavailable. Please message me on LinkedIn or Instagram.</p>}
              {statusMessage && <p className="form-notice">{statusMessage}</p>}
            </div>

            <p className="form-honesty-note">
              Resend processes your name, email and message for delivery.
            </p>
          </form>
    </div>
    <div className="switches"><SocialLinks/></div>
  </Chapter>
}
