import { createPageMetadata, ROUTES } from '@/shared/seo'
import { JoinFlow } from './sections'

export const metadata = createPageMetadata({
  title: 'Open your kitchen',
  description:
    'Open your own home kitchen on Mother Bhojan. Complete a short form, and a Community Manager will call you within 24 hours.',
  path: ROUTES.join,
})

export default function JoinPage() {
  return <JoinFlow />
}
