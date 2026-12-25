'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { ComponentProps, MouseEvent } from 'react'
import { businessHref } from '@/lib/business-discovery'

type Props = Omit<ComponentProps<typeof Link>, 'href' | 'onClick'> & { id: string; city?: string; service?: string; returnTo?: string }

// The link itself is the listing's one public address, so search engines and copied
// links never pick up a visitor's filters. A normal click still carries them along.
export default function BusinessLink({ id, city, service, returnTo, ...props }: Props) {
  const router = useRouter()
  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    router.push(businessHref(id, city, service, returnTo))
  }
  return <Link {...props} href={businessHref(id)} onClick={open} />
}
