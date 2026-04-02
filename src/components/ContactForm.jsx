import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { Button } from './Button'

const initial = { name: '', email: '', subject: '', message: '' }

export function ContactForm({ className = '' }) {
  const [values, setValues] = useState(initial)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!publicKey || !serviceId || !templateId) {
      setError(
        'Email is not configured. Add VITE_EMAILJS_PUBLIC_KEY, VITE_EMAILJS_SERVICE_ID, and VITE_EMAILJS_TEMPLATE_ID to your .env file.',
      )
      setStatus('error')
      return
    }

    setStatus('sending')
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.name,
          from_email: values.email,
          subject: values.subject,
          message: values.message,
        },
        { publicKey },
      )
      setStatus('success')
      setValues(initial)
    } catch (err) {
      console.error(err)
      setStatus('error')
      setError('Something went wrong. Please try again or email us directly.')
    }
  }

  const inputCls =
    'mt-2 w-full rounded-2xl border border-zinc-100 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20'

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="contact-name" className="text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-500">
            Full name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            className={inputCls}
            placeholder="Your name"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-email" className="text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-500">
            Email address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            className={inputCls}
            placeholder="you@example.com"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-subject" className="text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-500">
            Subject
          </label>
          <select
            id="contact-subject"
            name="subject"
            required
            value={values.subject}
            onChange={handleChange}
            className={inputCls}
          >
            <option value="">Select a topic</option>
            <option value="Booking">Booking</option>
            <option value="Collaboration">Collaboration</option>
            <option value="Press">Press</option>
            <option value="General">General</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-500">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            value={values.message}
            onChange={handleChange}
            className={`${inputCls} resize-y min-h-[140px]`}
            placeholder="Tell us about the vibe..."
          />
        </div>
      </div>

      {status === 'error' && error && (
        <p className="mt-4 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
      {status === 'success' && (
        <p className="mt-4 text-sm text-emerald-600" role="status">
          Message sent. We’ll get back to you soon.
        </p>
      )}

      <Button
        type="submit"
        variant="primary"
        className="mt-8 w-full !py-4 text-sm uppercase tracking-wide sm:w-auto"
        disabled={status === 'sending'}
      >
        {status === 'sending' ? 'Sending…' : 'Send frequency'}
      </Button>
    </form>
  )
}
