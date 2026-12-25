import { test } from 'node:test'
import assert from 'node:assert/strict'
import { needsConfirmation, resetErrorMessage, signInErrorMessage, signUpErrorMessage } from '../lib/auth-messages'

const limit = { message: 'email rate limit exceeded', status: 429, code: 'over_email_send_rate_limit' }

test('the hourly email limit offers a way forward', () => {
  assert.match(signUpErrorMessage(limit), /Continue with Google.*about an hour/)
  assert.match(resetErrorMessage(limit), /about an hour/)
  assert.match(signUpErrorMessage({ message: 'Email rate limit exceeded' }), /about an hour/)
})
test('other failures keep their own message', () => {
  assert.equal(signUpErrorMessage({ message: 'Password is too weak', status: 422 }), 'Password is too weak')
  assert.match(resetErrorMessage({ message: 'slow down', status: 429, code: 'over_request_rate_limit' }), /few minutes/)
  assert.match(resetErrorMessage({ message: 'boom', status: 500 }), /could not send/)
})
test('sign-in explains unconfirmed emails and wrong passwords in plain words', () => {
  assert.ok(needsConfirmation({ message: 'Email not confirmed', status: 400, code: 'email_not_confirmed' }))
  assert.match(signInErrorMessage({ message: 'Email not confirmed' }), /confirm your email/)
  assert.match(signInErrorMessage({ message: 'Invalid login credentials', status: 400 }), /joined with Google/)
  assert.ok(!needsConfirmation({ message: 'Invalid login credentials' }))
})
