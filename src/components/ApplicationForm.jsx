import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { Button } from './Button'

const initial = {
  name: '',
  email: '',
  role: '',
  portfolio: '',
  vibe: '',
}

const inputCls =
  'mt-2 w-full rounded-2xl border border-zinc-100 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20'

export function ApplicationForm() {
  const [values, setValues] = useState(initial)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId =
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID_JOIN || import.meta.env.VITE_EMAILJS_TEMPLATE_ID

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!publicKey || !serviceId || !templateId) {
      setError(
        'Email is not configured. Add EmailJS keys to your .env (see .env.example).',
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
          role: values.role,
          portfolio: values.portfolio,
          message: `Vibe in 3 words: ${values.vibe}\n\n---\nJoin application`,
          subject: `Join application — ${values.role}`,
        },
        { publicKey },
      )
      setStatus('success')
      setValues(initial)
    } catch (err) {
      console.error(err)
      setStatus('error')
      setError('Could not send. Try again or email mgmt@vibeschale.com.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-zinc-100 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900">Ready to apply?</h2>
      <p className="mt-2 text-sm text-zinc-600">
        Tell us who you are and how you want to plug into the movement.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-5">
        <div>
          <label htmlFor="app-name" className="text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-500">
            Full name
          </label>
          <input
            id="app-name"
            name="name"
            type="text"
            required
            value={values.name}
            onChange={handleChange}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="app-email" className="text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-500">
            Email
          </label>
          <input
            id="app-email"
            name="email"
            type="email"
            required
            value={values.email}
            onChange={handleChange}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="app-role" className="text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-500">
            Role of interest
          </label>
          <select
            id="app-role"
            name="role"
            required
            value={values.role}
            onChange={handleChange}
            className={inputCls}
          >
            <option value="">Choose a role</option>
            <option value="DJ / Selector">DJ / Selector</option>
            <option value="Photographer">Photographer</option>
            <option value="Videographer">Videographer</option>
            <option value="Volunteer / Crew">Volunteer / Crew</option>
            <option value="Creative collaborator">Creative collaborator</option>
          </select>
        </div>
        <div>
          <label htmlFor="app-portfolio" className="text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-500">
            Portfolio / social link
          </label>
          <input
            id="app-portfolio"
            name="portfolio"
            type="url"
            required
            placeholder="https://"
            value={values.portfolio}
            onChange={handleChange}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="app-vibe" className="text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-500">
            Your &quot;vibe&quot; in 3 words
          </label>
          <input
            id="app-vibe"
            name="vibe"
            type="text"
            required
            value={values.vibe}
            onChange={handleChange}
            className={inputCls}
            placeholder="e.g. Raw, communal, loud"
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
          Application sent. Welcome to the frequency.
        </p>
      )}

      <Button type="submit" variant="primary" className="mt-8 w-full !py-4 uppercase tracking-wide" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send application'}
      </Button>
    </form>
  )
}
