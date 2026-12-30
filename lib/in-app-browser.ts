// Google refuses its sign-in page inside another app's built-in browser ("disallowed_useragent"),
// which is where links tapped in Facebook, Instagram and similar apps open.
export function isInAppBrowser(userAgent: string) {
  return /\bFBAN\/|\bFBAV\/|\bFB_IAB\/|\bInstagram\b|\bMessengerForiOS\b|\bLinkedInApp\b|\bBytedanceWebview\b|\bmusical_ly\b|; wv\)/.test(userAgent)
}
