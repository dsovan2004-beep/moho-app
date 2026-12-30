type AuthFailure = { message: string; status?: number; code?: string }

// Each address has to wait a minute between emails. It arrives under the same code as the hourly limit.
export function isTooSoon(error: AuthFailure) {
  return /only request this after/i.test(error.message)
}
const TOO_SOON = 'We just sent you an email. Check your inbox and spam folder, or wait a minute and ask again.'

// Confirmation and reset emails share an hourly limit across the whole site.
export function isEmailLimit(error: AuthFailure) {
  if (isTooSoon(error)) return false
  return error.code === 'over_email_send_rate_limit' || /email rate limit/i.test(error.message)
}

export function signUpErrorMessage(error: AuthFailure) {
  if (isTooSoon(error)) return TOO_SOON
  if (isEmailLimit(error)) return 'We can’t send another confirmation email right now. Use Continue with Google above, or try again in about an hour.'
  return error.message
}

// Supabase refuses a password sign-in until the emailed link is opened.
export function needsConfirmation(error: AuthFailure) {
  return error.code === 'email_not_confirmed' || /email not confirmed/i.test(error.message)
}

export function signInErrorMessage(error: AuthFailure) {
  if (needsConfirmation(error)) return 'Please confirm your email first. Open the link we sent you, or send a new one below.'
  if (error.code === 'invalid_credentials' || /invalid login credentials/i.test(error.message)) return 'That email and password don’t match. If you joined with Google or Facebook, use that button above, or reset your password.'
  if (error.status === 429) return 'Too many tries. Please wait a few minutes and try again.'
  return 'We could not sign you in. Check your connection and try again.'
}

export function resetErrorMessage(error: AuthFailure) {
  if (isTooSoon(error)) return TOO_SOON
  if (isEmailLimit(error)) return 'We can’t send another email right now. Please try again in about an hour. If you joined with Google, use Continue with Google on the sign-in page.'
  if (error.status === 429) return 'Too many requests. Please wait a few minutes and try again.'
  return 'We could not send the email. Please try again.'
}
