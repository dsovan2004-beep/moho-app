import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resetErrorMessage, signUpErrorMessage } from '../lib/auth-messages'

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
