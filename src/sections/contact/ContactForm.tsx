import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Send, Loader2 } from 'lucide-react'
import { Button } from '../../components/Button'
import { Toast } from '../../components/Toast'
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../../lib/validateContactForm'
import { buildMailtoUrl } from '../../lib/buildMailtoUrl'
import { submitContactMessage } from '../../lib/submitContactMessage'
import { companyInfo } from '../../data/company'

const initialValues: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const fieldClasses =
  'w-full rounded-lg border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-400 transition-colors focus:border-navy-400 focus-visible:ring-2 focus-visible:ring-gold-500 disabled:bg-navy-50 disabled:text-navy-500'

interface ToastState {
  message: string
  variant: 'success' | 'error'
}

/**
 * Contact form with client-side validation. A valid submission is POSTed to the
 * API, which stores it for the admin inbox; if the API cannot be reached the
 * message falls back to the visitor's own mail client via a `mailto:` URL, so a
 * backend outage never silently swallows an enquiry.
 *
 * The fields are only cleared on a confirmed save. After a `mailto:` handoff
 * they stay filled, because the browser gives no signal for whether a mail app
 * actually opened — clearing would destroy the message of anyone without one.
 */
export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialValues)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  // Content and visibility are separate so the toast keeps its text while it
  // animates out — clearing them together would blank the message first.
  const [toast, setToast] = useState<ToastState>({ message: '', variant: 'success' })
  const [toastVisible, setToastVisible] = useState(false)
  const toastTimer = useRef<number | undefined>(undefined)

  // A submission that resolves after the visitor navigates away would otherwise
  // set state on an unmounted component and leave a timer running.
  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  function showToast(next: ToastState) {
    setToast(next)
    setToastVisible(true)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToastVisible(false), 8000)
  }

  function handleChange(field: keyof ContactFormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))
    // Clear a field's error as soon as the user starts correcting it.
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    const validationErrors = validateContactForm(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) return

    setSubmitting(true)

    const outcome = await submitContactMessage(values, () => {
      // Navigating rather than opening a new window avoids a popup blocker
      // swallowing the request; the browser stays on the page because mailto:
      // is an external protocol.
      window.location.href = buildMailtoUrl(values, companyInfo.email)
    })

    setSubmitting(false)

    switch (outcome.kind) {
      case 'saved':
        setValues(initialValues)
        setErrors({})
        showToast({ message: 'Thanks — your message is with us. We’ll be in touch shortly.', variant: 'success' })
        break

      case 'mailto':
        showToast({
          message: 'Opening your email app — press send there to reach us.',
          variant: 'success',
        })
        break

      case 'invalid':
        // The server validates the same rules as the client, so this only fires
        // for something the client copy cannot see (a length cap, say). Its
        // keys are field names, which is exactly the errors shape.
        setErrors(outcome.fieldErrors as ContactFormErrors)
        break

      case 'failed':
        showToast({ message: outcome.message, variant: 'error' })
        break
    }
  }

  return (
    <>
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-sm font-semibold text-navy-800">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(e) => handleChange('name', e.target.value)}
              disabled={submitting}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
              className={`${fieldClasses} ${errors.name ? 'border-red-400' : 'border-navy-200'}`}
              placeholder="Jane Doe"
            />
            {errors.name && (
              <p id="name-error" className="text-xs font-medium text-red-600">
                {errors.name}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-semibold text-navy-800">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              disabled={submitting}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={`${fieldClasses} ${errors.email ? 'border-red-400' : 'border-navy-200'}`}
              placeholder="jane@company.com"
            />
            {errors.email && (
              <p id="email-error" className="text-xs font-medium text-red-600">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="subject" className="text-sm font-semibold text-navy-800">
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            value={values.subject}
            onChange={(e) => handleChange('subject', e.target.value)}
            disabled={submitting}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'subject-error' : undefined}
            className={`${fieldClasses} ${errors.subject ? 'border-red-400' : 'border-navy-200'}`}
            placeholder="Odoo implementation inquiry"
          />
          {errors.subject && (
            <p id="subject-error" className="text-xs font-medium text-red-600">
              {errors.subject}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="message" className="text-sm font-semibold text-navy-800">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={values.message}
            onChange={(e) => handleChange('message', e.target.value)}
            disabled={submitting}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className={`${fieldClasses} resize-none ${errors.message ? 'border-red-400' : 'border-navy-200'}`}
            placeholder="Tell us a little about your project or challenge..."
          />
          {errors.message && (
            <p id="message-error" className="text-xs font-medium text-red-600">
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button type="submit" size="lg" className="w-full sm:w-fit" disabled={submitting}>
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Send className="h-4 w-4" aria-hidden="true" />
            )}
            {submitting ? 'Sending…' : 'Send Message'}
          </Button>
          <p className="text-xs text-navy-500">
            We usually reply within one business day. Prefer email?{' '}
            <a
              href={`mailto:${companyInfo.email}`}
              className="font-medium text-navy-800 underline underline-offset-2 hover:text-gold-600"
            >
              {companyInfo.email}
            </a>
          </p>
        </div>
      </form>

      <Toast
        message={toast.message}
        variant={toast.variant}
        visible={toastVisible}
        onDismiss={() => setToastVisible(false)}
      />
    </>
  )
}
