// Database reads made while the server builds a page.
// On December 28, 2026 Supabase's gateway sometimes could not reach its API and answered 522 after
// about 19 seconds. Trying again did not help: Next.js hands a repeated identical read the first
// answer again within one page load. A read with its own signal is really sent again, and the limit
// stops a stuck one early.
const LIMITS = [6_000, 6_000, 12_000]
const PAUSES = [300, 1_000]
const BRIEF_FAILURES = [408, 502, 503, 504, 520, 521, 522, 523, 524]

type Timing = { limits?: number[]; pauses?: number[] }

export function createServerFetch(send: typeof fetch = (input, init) => fetch(input, init), { limits = LIMITS, pauses = PAUSES }: Timing = {}): typeof fetch {
  return async (input, init) => {
    const method = (init?.method ?? 'GET').toUpperCase()
    // Never repeat a write: the first one may have been saved.
    if (method !== 'GET' && method !== 'HEAD') return send(input, init)
    for (let attempt = 0; ; attempt++) {
      const last = attempt === limits.length - 1
      const limit = new AbortController()
      const timer = setTimeout(() => limit.abort(new Error('Database read took too long')), limits[attempt])
      let failure: string
      try {
        const signal = init?.signal ? AbortSignal.any([init.signal, limit.signal]) : limit.signal
        const response = await send(input, { ...init, signal })
        if (last || !BRIEF_FAILURES.includes(response.status)) return response
        failure = `status ${response.status}`
        await response.body?.cancel()
      } catch (error) {
        if (last || init?.signal?.aborted) throw error
        failure = limit.signal.aborted ? 'too slow' : 'no connection'
      } finally {
        clearTimeout(timer)
      }
      // The table name only: the rest of the address can hold what a visitor searched for.
      console.warn('Database read retry:', { table: tableName(input), attempt: attempt + 1, failure })
      await new Promise(resolve => setTimeout(resolve, pauses[attempt] ?? 0))
    }
  }
}

function tableName(input: RequestInfo | URL) {
  try {
    return new URL(input instanceof Request ? input.url : input).pathname.split('/').pop()
  } catch {
    return 'unknown'
  }
}
