type AuthFailure = { message: string; status?: number; code?: string }

// Confirmation and reset emails share a small hourly limit across the whole site.
export function isEmailLimit(error: AuthFailure) {
  return error.code === 'over_email_send_rate_limit' || /email rate limit/i.test(error.message)
}

export function signUpErrorMessage(error: AuthFailure) {
  if (isEmailLimit(error)) return 'We can’t send another confirmation email right now. Use Continue with Google above, or try again in about an hour.'
  return error.message
}

export function resetErrorMessage(error: AuthFailure) {
  if (isEmailLimit(error)) return 'We can’t send another email right now. Please try again in about an hour. If you joined with Google, use Continue with Google on the sign-in page.'
  if (error.status === 429) return 'Too many requests. Please wait a few minutes and try again.'
  return 'We could not send the email. Please try again.'
}
