import type { PublicSubmissionResult } from '@/features/appDownload/services/app-waitlist.api'
import { ApiUrl, apiRequest, publicWebsiteAuthHeaders } from '@/shared/lib'

/**
 * Join-as-a-kitchen applications → POST /api/public/kitchen-applications.
 * Field names match the backend request (snake_case). The server keeps one application
 * per mobile: a repeat is not saved and comes back as a success with `alreadySubmitted: true`.
 */
export type KitchenApplication = {
  lead_id: string
  full_name: string
  mobile: string
  address: string
  pin_code: string
  cuisine: string
  orders_capacity: string
  family_supportive: 'yes' | 'no'
  signature_dishes: string
  why_join?: string
  consent: 'yes'
  source?: string
  submitted_at?: string
}

/** Resolves to true when this mobile had already applied (nothing new was saved). */
export async function submitKitchenLead(application: KitchenApplication): Promise<boolean> {
  const result = await apiRequest<PublicSubmissionResult>(ApiUrl.kitchenApplications, {
    method: 'POST',
    body: JSON.stringify(application),
    headers: publicWebsiteAuthHeaders(),
  })
  return result?.alreadySubmitted === true
}

/** Short readable id for one application, e.g. "MB-7K3QX9". */
export function newLeadId(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let id = ''
  for (let i = 0; i < 6; i++) id += chars[Math.floor(Math.random() * chars.length)]
  return `MB-${id}`
}
