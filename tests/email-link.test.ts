import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readEmailLink } from '../lib/email-link'

const hash = 'pkce_' + 'a1'.repeat(28)
test('account email links are read only when complete and of a known kind', () => {
  assert.deepEqual(readEmailLink(`?token_hash=${hash}&type=recovery`), { tokenHash: hash, type: 'recovery' })
  assert.deepEqual(readEmailLink(`?token_hash=${hash}&type=email`), { tokenHash: hash, type: 'email' })
  for (const bad of ['', '?type=email', `?token_hash=${hash}`, `?token_hash=${hash}&type=email_change`, '?token_hash=short&type=email', `?token_hash=${hash}%3Cb%3E&type=email`]) assert.equal(readEmailLink(bad), null, bad)
})
