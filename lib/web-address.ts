// People type "mybusiness.com" or "www.mybusiness.com". Finish the address for them.
// Returns '' for an empty box and null when it cannot be a web address.
export function webAddress(value: string): string | null {
  const typed = value.trim()
  if (!typed) return ''
  try {
    if (/\s/.test(typed)) return null
    const url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(typed) ? typed : `https://${typed}`)
    const usable = /^https?:$/.test(url.protocol) && /^[^.].*\.[a-z\d-]{2,}$/i.test(url.hostname) && !url.username && !url.password
    return usable ? url.href : null
  } catch { return null }
}
