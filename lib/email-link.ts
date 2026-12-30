// Account emails link to moholocal.com instead of the sign-in service's own address,
// which mail providers can mistake for a scam next to a moholocal.com sender.
export type EmailLinkType = 'email' | 'recovery'

export function readEmailLink(search: string): { tokenHash: string; type: EmailLinkType } | null {
  const params = new URLSearchParams(search)
  const tokenHash = params.get('token_hash') ?? ''
  const type = params.get('type')
  if (!/^[\w-]{20,200}$/.test(tokenHash) || (type !== 'email' && type !== 'recovery')) return null
  return { tokenHash, type }
}
