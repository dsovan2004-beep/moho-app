import { facebookShareUrl } from '@/lib/share-links'

const TONES = {
  blue: 'bg-[#0866ff] px-4 text-white hover:bg-[#0757d9] focus-visible:outline-blue-700',
  outline: 'border border-slate-300 bg-white px-3 text-[#19352d] hover:border-[#19352d] focus-visible:outline-blue-700',
  dark: 'border border-white/30 bg-white/15 px-2 text-white hover:bg-white/25 focus-visible:outline-amber-300',
}

export default function FacebookShare({ url, what, label = 'Share on Facebook', tone = 'blue', className = '' }: { url: string; what: string; label?: string; tone?: keyof typeof TONES; className?: string }) {
  return <a href={facebookShareUrl(url)} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${what}${label.includes('Facebook') ? '' : ' on Facebook'} (opens in a new tab)`}
    className={`inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${TONES[tone]} ${className}`}>
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={`h-5 w-5 shrink-0 ${tone === 'outline' ? 'text-[#0866ff]' : ''}`}><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.6-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z" /></svg>
    {label}
  </a>
}
