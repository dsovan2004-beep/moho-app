// A hidden duplicate whose real listing is public. Add an entry only after the
// listing data work confirms both records describe the same business location.
const MOVED: Record<string, string> = {
  // PetSmart Tracy, confirmed December 24, 2026
  'd0821b3f-61c7-455d-a11d-6da254844bb9': '4b2abf36-68be-4b40-aac4-f7e463642782',
}
export function movedListing(id: string): string | null {
  return Object.prototype.hasOwnProperty.call(MOVED, id) ? `/business/${MOVED[id]}` : null
}
