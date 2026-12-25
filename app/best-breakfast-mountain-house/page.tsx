import { permanentRedirect } from 'next/navigation'

export const runtime = 'nodejs'

// One list per need: this address repeated the page it now leads to.
export default function Page() {
  permanentRedirect('/mountain-house/restaurants')
}
