import {UUID} from './directory-requests'
export function businessPhotoTarget(value:string):string|null {
  const text=value.trim()
  if(UUID.test(text))return text
  try{const url=new URL(text);if(url.origin!=='https://www.moholocal.com'||url.search||url.hash)return null
    const match=url.pathname.match(/^\/business\/([^/]+)$/);return match&&UUID.test(match[1])?match[1]:null
  }catch{return null}
}
export const BUSINESS_PHOTO_BUCKET = 'business-photo-submissions'
export const BUSINESS_PHOTO_LIMIT = 6
export const BUSINESS_PHOTO_PERMISSION = 'I own these photos or have the photographer’s permission, and authorize MoHoLocal to publish them on this business listing. I have permission from identifiable people and have removed private customer details.'
export type BusinessPhotoPurpose = 'gallery'|'logo'
export const BUSINESS_LOGO_PERMISSION = 'I own this logo or am authorized to use it for this business, and authorize MoHoLocal to publish it on this business listing.'
export const businessLogoCaption = (name: string) => `${name.trim().slice(0,240)} logo`
export const BUSINESS_PHOTO_STATUSES: Record<string, string> = {
  uploading: 'Upload incomplete — not submitted', pending: 'Pending admin review — private',
  approved: 'Published', rejected: 'Not approved — private', withdrawn: 'Withdrawn', replaced: 'Replaced by a newer logo — no longer public',
}
export interface BusinessPhoto {
  id: string; business_id: string; submitted_by: string; object_path: string
  caption: string; credit: string; status: string; created_at: string
  review_note: string | null; permission_text: string; permission_granted_at: string
  purpose?: BusinessPhotoPurpose
  intake_kind?: 'owner'|'admin_on_behalf'; permission_evidence?: string|null
}
export function checkBusinessPhotoFiles(files: readonly {type: string; size: number}[]) {
  if (!files.length || files.length > BUSINESS_PHOTO_LIMIT) throw new Error('Choose 1–6 photos.')
  if (files.some(f => !['image/jpeg','image/png','image/webp'].includes(f.type))) throw new Error('Choose JPG, PNG or WebP photos. Export HEIC photos as JPG first.')
  if (files.some(f => f.size <= 0 || f.size > 10 * 1024 * 1024)) throw new Error('Each original photo must be a nonempty file up to 10 MB.')
}
export function checkBusinessLogoFiles(files: readonly {type: string; size: number}[]) {
  if (files.length !== 1) throw new Error('Choose one logo file.')
  checkBusinessPhotoFiles(files)
}
// Logos often sit in a large blank square. Finds the artwork inside a near-white margin so it
// stays readable at listing size; returns null when there is no white margin or nothing to crop to.
export function logoBounds(rgba: Uint8ClampedArray, width: number, height: number) {
  const blank = (x: number, y: number) => {const i=(y*width+x)*4; return rgba[i]>244 && rgba[i+1]>244 && rgba[i+2]>244}
  if (![[0,0],[width-1,0],[0,height-1],[width-1,height-1]].every(([x,y]) => blank(x,y))) return null
  let left=width, top=height, right=-1, bottom=-1
  for (let y=0;y<height;y++) for (let x=0;x<width;x++) if (!blank(x,y)) {
    if (x<left) left=x; if (x>right) right=x; if (y<top) top=y; if (y>bottom) bottom=y
  }
  return right<0 ? null : {x:left,y:top,width:right-left+1,height:bottom-top+1}
}
export function isJpeg(bytes: Uint8Array) {
  return bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff
    && bytes[bytes.length-2] === 0xff && bytes[bytes.length-1] === 0xd9
}
// Re-encode in the browser: no EXIF/GPS or original filenames are sent to storage.
export async function prepareBusinessPhoto(file: File, purpose: BusinessPhotoPurpose = 'gallery'): Promise<Blob> {
  checkBusinessPhotoFiles([file])
  const bitmap = await createImageBitmap(file)
  try {
    if (!bitmap.width || !bitmap.height || bitmap.width * bitmap.height > 40000000) throw new Error('Photo dimensions are too large. Choose a smaller image.')
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height))
    let canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(bitmap.width * scale)); canvas.height = Math.max(1, Math.round(bitmap.height * scale))
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Your browser could not prepare this photo.')
    ctx.fillStyle = '#fff'; ctx.fillRect(0,0,canvas.width,canvas.height); ctx.drawImage(bitmap,0,0,canvas.width,canvas.height)
    const art = purpose === 'logo' ? logoBounds(ctx.getImageData(0,0,canvas.width,canvas.height).data,canvas.width,canvas.height) : null
    if (art) {
      const cropped = document.createElement('canvas'); cropped.width = art.width; cropped.height = art.height
      const croppedCtx = cropped.getContext('2d')
      if (!croppedCtx) throw new Error('Your browser could not prepare this logo.')
      croppedCtx.drawImage(canvas,art.x,art.y,art.width,art.height,0,0,art.width,art.height); canvas = cropped
    }
    const blob = await new Promise<Blob>((resolve,reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error('Photo could not be prepared.')), 'image/jpeg', .86))
    if (!blob.size || blob.size > 2 * 1024 * 1024) throw new Error('Prepared photo exceeds 2 MB. Choose a smaller photo.')
    return blob
  } finally { bitmap.close() }
}
