import Image from 'next/image'
import { mLogo } from '@/assets/images/logos'

/** The green Mother Bhojan "M" mark, sized like an inline icon (used on "Open your kitchen" buttons). */
export default function MLogoIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return <Image src={mLogo} alt="" width={20} height={20} className={`shrink-0 ${className}`} aria-hidden />
}
