'use client'
import {useEffect,useRef,useState} from 'react'
export default function BusinessLogo({id,name,fallback}:{id:string|null;name:string;fallback:string}) {
  const [failed,setFailed]=useState(false),image=useRef<HTMLImageElement>(null)
  // An image that failed before hydration never fires onError in React.
  useEffect(()=>{if(image.current?.complete&&!image.current.naturalWidth)setFailed(true)},[])
  if(id&&!failed)return <img ref={image} src={`/api/business-photo/${id}`} alt={`${name} logo`} onError={()=>setFailed(true)}
    className="h-16 sm:h-20 w-auto min-w-16 max-w-[9rem] sm:max-w-[14rem] bg-white rounded-2xl p-2 object-contain shrink-0 shadow-lg"/>
  return <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-2xl flex items-center justify-center text-3xl sm:text-4xl shrink-0 shadow-lg">{fallback}</div>
}
