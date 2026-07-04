import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { AnimatePresence, motion } from 'framer-motion'
import { X, CheckCircle2, Loader2, MessageCircle } from 'lucide-react'
import { createLead } from '../lib/api.js'
import { whatsappLink } from '../data/site.js'

// Reusable lead-capture modal.
// props: open, onClose, source, details (object), buildMessage(name, phone) => string, title
export default function LeadModal({ open, onClose, source, details = {}, buildMessage, title = 'Get Your Quote' }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const [status, setStatus] = useState('idle') // idle | submitting | done
  const [waUrl, setWaUrl] = useState('#')

  const close = () => {
    setStatus('idle')
    reset()
    onClose()
  }

  const onSubmit = async (form) => {
    setStatus('submitting')
    const message = buildMessage
      ? buildMessage(form.name, form.phone)
      : `Hi, I'd like a quote. Name: ${form.name}, Phone: ${form.phone}`
    const url = whatsappLink(message)
    setWaUrl(url)

    try {
      await createLead({
        name: form.name,
        phone: form.phone,
        source,
        details,
        message,
      })
    } catch (err) {
      // Even if the API fails, we still hand the lead to WhatsApp so it isn't lost.
      console.error('Lead save failed, continuing to WhatsApp:', err?.message)
    }

    // Open WhatsApp with the pre-filled message.
    window.open(url, '_blank', 'noopener,noreferrer')
    setStatus('done')
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="absolute inset-0 bg-black/50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl md:p-8"
          >
            <button onClick={close} aria-label="Close" className="absolute right-4 top-4 text-ink-muted hover:text-ink">
              <X size={22} />
            </button>

            {status === 'done' ? (
              <div className="py-4 text-center">
                <CheckCircle2 className="mx-auto mb-4 text-success" size={56} />
                <h3 className="text-xl font-bold text-ink">Request received!</h3>
                <p className="mt-2 text-ink-muted">
                  Thanks — our team will reach out shortly. We’ve also opened WhatsApp with your details.
                </p>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn mt-6 w-full bg-success text-white hover:opacity-90"
                >
                  <MessageCircle size={18} /> Open WhatsApp again
                </a>
                <button onClick={close} className="mt-3 w-full text-sm text-ink-muted hover:text-ink">
                  Close
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-ink">{title}</h3>
                <p className="mt-1 text-sm text-ink-muted">
                  Share your details and we’ll send your quote right away.
                </p>
                <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
                  <div>
                    <label className="label" htmlFor="lead-name">Full Name</label>
                    <input
                      id="lead-name"
                      className="field"
                      placeholder="Your name"
                      {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Enter your name' } })}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="label" htmlFor="lead-phone">Phone Number</label>
                    <input
                      id="lead-phone"
                      inputMode="numeric"
                      className="field"
                      placeholder="10-digit mobile number"
                      {...register('phone', {
                        required: 'Phone is required',
                        pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10-digit number' },
                      })}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
                  </div>
                  <button type="submit" disabled={status === 'submitting'} className="btn-primary w-full">
                    {status === 'submitting' ? (
                      <><Loader2 size={18} className="animate-spin" /> Sending…</>
                    ) : (
                      'Get Quote on WhatsApp'
                    )}
                  </button>
                  <p className="text-center text-xs text-ink-muted">
                    By submitting you agree to be contacted about your enquiry.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
