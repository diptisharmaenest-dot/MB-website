import { apiRequest } from '@/shared/lib'

/**
 * API path that stores Contact Us messages.
 * Set NEXT_PUBLIC_CONTACT_ENDPOINT (e.g. `/api/public/contact-messages`) once the
 * backend endpoint exists. Until then nothing is saved and the form shows an error
 * with the email address, so nobody is thanked for a message we never got.
 */
const CONTACT_ENDPOINT = (process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? '').trim()

export type ContactTopic = 'ordering' | 'kitchen' | 'my-order' | 'other'

export type ContactMessage = {
  topic: ContactTopic
  name: string
  contact: string
  contactType: 'phone' | 'email'
  orderNumber?: string
  message: string
}

export async function submitContactMessage(entry: ContactMessage): Promise<void> {
  if (!CONTACT_ENDPOINT) {
    throw new Error('Contact form is not connected: NEXT_PUBLIC_CONTACT_ENDPOINT is not set')
  }
  const token = (process.env.NEXT_PUBLIC_PUBLIC_WEBSITE_BEARER_TOKEN ?? '').trim()
  await apiRequest(CONTACT_ENDPOINT, {
    method: 'POST',
    body: JSON.stringify(entry),
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  })
}
