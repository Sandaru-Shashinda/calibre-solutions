import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import { Button } from '../../components/Button'
import { Toast } from '../../components/Toast'
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../../lib/validateContactForm'

const initialValues: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const fieldClasses =
  'w-full rounded-lg border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-400 transition-colors focus:border-navy-400 focus-visible:ring-2 focus-visible:ring-gold-500'

/** Contact form with client-side validation. No backend — submissions are logged and toasted. */
export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialValues)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [toastVisible, setToastVisible] = useState(false)

  function handleChange(field: keyof ContactFormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))
    // Clear a field's error as soon as the user starts correcting it.
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationErrors = validateContactForm(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) return

    // No backend is wired up — log the payload and confirm to the user via toast.
    console.log('Contact form submitted:', values)
    setToastVisible(true)
    setValues(initialValues)
    window.setTimeout(() => setToastVisible(false), 4000)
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

        <Button type="submit" size="lg" className="w-full sm:w-fit">
          <Send className="h-4 w-4" aria-hidden="true" />
          Send Message
        </Button>
      </form>

      <Toast
        message="Thanks for reaching out — we'll be in touch within one business day."
        visible={toastVisible}
        onDismiss={() => setToastVisible(false)}
      />
    </>
  )
}
