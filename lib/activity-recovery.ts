export class ActivityReadError extends Error {
  constructor(readonly stage:string,readonly status:number,readonly code?:string) {
    super('Activity data could not load')
    this.name='ActivityReadError'
  }
}
export function activityFailureSummary(error:unknown) {
  return error instanceof ActivityReadError
    ? {stage:error.stage,status:error.status,code:error.code}
    : {stage:'transport',status:null,code:null}
}
export function isTransientActivityFailure(error:unknown) {
  if(error instanceof ActivityReadError)return [0,408,502,503,504].includes(error.status)
  return error instanceof TypeError && /fetch failed|failed to fetch|networkerror|network request failed/i.test(error.message)
}
export async function recoverActivityRead<T>(read:()=>Promise<T>,onRetry:(error:unknown)=>void=()=>{}):Promise<T> {
  try {return await read()} catch(error) {
    if(!isTransientActivityFailure(error))throw error
    onRetry(error)
    return read() // one fresh read; the second failure propagates to the visible error state
  }
}
