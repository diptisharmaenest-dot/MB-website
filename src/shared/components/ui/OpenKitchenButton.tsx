import Link from 'next/link'
import type { ReactNode } from 'react'
import { ROUTES } from '@/shared/seo/site'
import Button, { type ButtonVariant } from './Button'

type OpenKitchenButtonProps = {
  /** Where the click came from — saved on the lead as `source`. */
  source: string
  children?: ReactNode
  /** 'none' renders a plain link that keeps the caller's own classes untouched. */
  variant?: ButtonVariant | 'none'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
}

/**
 * Kitchen-partner CTA ("Open your kitchen"): takes the cook to the /join wizard,
 * where each step is captured as a lead. Replaces the app-download popup for cooks.
 */
export default function OpenKitchenButton({
  source,
  children = 'Open your kitchen',
  variant = 'partner',
  size,
  className,
  onClick,
}: OpenKitchenButtonProps) {
  const href = `${ROUTES.join}?from=${encodeURIComponent(source)}`

  if (variant === 'none') {
    return (
      <Link href={href} className={className} onClick={onClick}>
        {children}
      </Link>
    )
  }

  return (
    <Button href={href} variant={variant} size={size} className={className} onClick={onClick}>
      {children}
    </Button>
  )
}
