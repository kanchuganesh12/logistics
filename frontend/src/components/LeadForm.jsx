import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { createLead } from '../lib/api.js'
import { services } from '../data/services.js'

// Full lead form used on service pages + contact page.
// props: source, defaultService, compact (bool), showEmail (bool)
export default function LeadForm({ source = 'contact', defaultService = '', showEmail = true }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: { service: defaultService },
  })
  const [status, setStatus] = useState('idle')

  const onSubmit = async (form) => {
    setStatus('submitting')
    try {
      await createLead({
        name: form.name,
        phone: form.phone,
        email: form.email || undefined,
        source,
        details: { service: form.service || defaultService },
        message: form.message || undefined,
      })
      setStatus('done')
      reset()
      setTimeout(() => setStatus('idle'), 6000)
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div className="rounded-2xl border border-success/30 bg-success/5 p-8 text-center">
        <CheckCircle2 className="mx-auto mb-3 text-success" size={48} />
        <h3 className="text-lg font-bold text-ink">Thank you!</h3>
        <p className="mt-1 text-sm text-ink-muted">Your enquiry has been received. Our team will contact you shortly.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="label" htmlFor="lf-name">Full Name</label>
        <input id="lf-name" className="field" placeholder="Your name"
          {...register('name', { required: 'Name is required' })} />
        {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
      </div>

      <div>
        <label className="label" htmlFor="lf-phone">Phone Number</label>
        <input id="lf-phone" inputMode="numeric" className="field" placeholder="10-digit mobile number"
          {...register('phone', {
            required: 'Phone is required',
            pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10-digit number' },
          })} />
        {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
      </div>

      {showEmail && (
        <div>
          <label className="label" htmlFor="lf-email">Email <span className="font-normal text-ink-muted">(optional)</span></label>
          <input id="lf-email" type="email" className="field" placeholder="you@example.com"
            {...register('email', {
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
            })} />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
        </div>
      )}

      <div>
        <label className="label" htmlFor="lf-service">Service</label>
        <select id="lf-service" className="field" {...register('service')}>
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>{s.title}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="label" htmlFor="lf-message">Message <span className="font-normal text-ink-muted">(optional)</span></label>
        <textarea id="lf-message" rows={3} className="field resize-none" placeholder="Tell us about your requirement"
          {...register('message')} />
      </div>

      {status === 'error' && (
        <p className="text-sm text-red-500">Something went wrong. Please try again or call us directly.</p>
      )}

      <button type="submit" disabled={status === 'submitting'} className="btn-primary w-full">
        {status === 'submitting' ? <><Loader2 size={18} className="animate-spin" /> Sending…</> : 'Send Enquiry'}
      </button>
    </form>
  )
}
