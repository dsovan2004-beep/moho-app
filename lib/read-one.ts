import {ActivityReadError,recoverActivityRead} from './activity-recovery'

type OneRow={data:unknown;error:{code?:string}|null;status:number}

// null means the record really isn't there, so a page may answer "not found".
// A failed read throws instead: answering 404 would tell Google a live page is gone.
export async function readOne<T>(stage:string,read:()=>PromiseLike<OneRow>):Promise<T|null> {
  return recoverActivityRead(async()=>{
    const {data,error,status}=await read()
    if(error?.code==='22P02')return null // the address holds something that isn't a record ID
    if(error)throw new ActivityReadError(stage,status,error.code)
    return data as T|null
  })
}
