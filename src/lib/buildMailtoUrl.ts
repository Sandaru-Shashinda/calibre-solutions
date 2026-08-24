import type { ContactFormValues } from './validateContactForm'

/**
 * Builds a `mailto:` URL from a submitted contact form.
 *
 * The visitor's own name and email are repeated in the body because the
 * message is sent from *their* mail account — the From header already
 * identifies them, but only if their client is configured with the same
 * address they typed into the form.
 *
 * Line breaks use CRLF, which is what RFC 6068 expects for a mailto body. A
 * textarea hands back bare LF, so the message is normalised as well —
 * otherwise clients such as Outlook collapse it into one run-on paragraph.
 */
export function buildMailtoUrl(values: ContactFormValues, recipient: string): string {
  const message = values.message.trim().replace(/\r\n|\r|\n/g, '\r\n')

  const body = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    '',
    message,
  ].join('\r\n')

  const params = new URLSearchParams({ subject: values.subject.trim(), body })

  // URLSearchParams encodes spaces as "+", which mail clients render literally
  // in the subject line — mailto needs percent-encoding throughout.
  return `mailto:${recipient}?${params.toString().replace(/\+/g, '%20')}`
}
