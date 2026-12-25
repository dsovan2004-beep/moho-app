import { shareImage } from '@/lib/share-image'
import type { Metadata } from 'next'
import {MessageAlertProvider} from './components/MessageAlerts'
import SiteLayout from './components/SiteLayout'
import './globals.css'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  metadataBase:new URL('https://www.moholocal.com'),
  openGraph:{type:'website',siteName:'MoHoLocal',images:[shareImage()]},
  manifest:'/manifest.webmanifest',
  appleWebApp:{capable:true,title:'MoHoLocal',statusBarStyle:'default'},
  icons:{icon:'/icons/moho-192.png',apple:'/icons/moho-180.png'},
  title: 'MoHoLocal — Local Community Directory',
  description: 'Local directory, events, and community for Mountain House, Tracy, Lathrop and Manteca.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className="bg-gray-50 text-gray-900 antialiased min-h-screen">
    <MessageAlertProvider><SiteLayout>{children}</SiteLayout></MessageAlertProvider>
  </body></html>
}
