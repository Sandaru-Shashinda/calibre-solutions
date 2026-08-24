import { apiPost, ApiRequestError } from './apiClient'
import type { ContactFormValues } from './validateContactForm'

export type ContactSubmitOutcome =
  /** Stored in the database — the message is definitely with us. */
  | { kind: 'saved' }
  /**
   * The API was unreachable, so the message was handed to the visitor's mail
   * client instead. Nothing confirms they actually sent it, which is why this
   * stays a distinct outcome from `saved`.
   */
  | { kind: 'mailto' }
  /** The server rejected specific fields; `fieldErrors` is keyed by field name. */
  | { kind: 'invalid'; fieldErrors: Record<string, string> }
  /** Anything else — rate limiting, a 500, an unexpected shape. */
  | { kind: 'failed'; message: string }

/**
 * Sends a contact message to the API, falling back to `mailto:` when the server
 * cannot be reached.
 *
 * The fallback is deliberately narrow: only a network-level failure triggers it.
 * A 400 means the submission was genuinely wrong and should be corrected in the
 * form, and a 429 means the visitor is submitting too fast — bouncing either
 * one into a mail client would hide a problem they can act on.
 */
export async function submitContactMessage(
  values: ContactFormValues,
  onMailtoFallback: () => void,
): Promise<ContactSubmitOutcome> {
  try {
    await apiPost('/contact', {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    })

    return { kind: 'saved' }
  } catch (error) {
    if (!(error instanceof ApiRequestError)) {
      return { kind: 'failed', message: 'Something went wrong. Please try again.' }
    }

    if (error.isNetworkError) {
      onMailtoFallback()
      return { kind: 'mailto' }
    }

    if (error.status === 400 && error.fieldErrors) {
      return { kind: 'invalid', fieldErrors: error.fieldErrors }
    }

    return { kind: 'failed', message: error.message }
  }
}
