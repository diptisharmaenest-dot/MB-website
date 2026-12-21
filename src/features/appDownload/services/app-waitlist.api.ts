import { ApiUrl, apiRequest, publicWebsiteAuthHeaders } from '@/shared/lib'

/**
 * "Notify me when the app launches" sign-ups → POST /api/public/app-waitlist.
 * A contact already on the list is still a success, with `alreadySubmitted: true`.
 */
export type AppWaitlistEntry = {
  contact: string
  contactType: 'phone' | 'email'
  platform: 'android' | 'ios' | 'desktop'
  source: string
}

/** Server reply to the public forms (PublicSubmissionResponse). */
export type PublicSubmissionResult = {
  success?: boolean
  /** True when this phone or email had already submitted the form; nothing new was saved. */
  alreadySubmitted?: boolean
  message?: string
}

/** Resolves to true when the contact was already on the list. */
export async function submitAppWaitlist(entry: AppWaitlistEntry): Promise<boolean> {
  const result = await apiRequest<PublicSubmissionResult>(ApiUrl.appWaitlist, {
    method: 'POST',
    body: JSON.stringify(entry),
    headers: publicWebsiteAuthHeaders(),
  })
  return result?.alreadySubmitted === true
}
