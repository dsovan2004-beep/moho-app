// Keep an explicitly supplied locality; do not append the listing city twice.
export function businessMapQuery(address:string,city:string) {
 const value=address.trim()
 if(!value)return ''
 const escaped=city.trim().replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
 const hasCity=escaped&&new RegExp(`(?:^|,)\\s*${escaped}(?=\\s*(?:,|$))`,'i').test(value)
 const hasState=/(?:,|\s)(?:CA|California)\b/i.test(value)
 if(hasCity)return hasState?value:`${value}, CA`
 // A complete supplied address wins over a conflicting listing-city field.
 if(/\b[A-Z]{2}\s+\d{5}(?:-\d{4})?\b/.test(value))return value
 return `${value}, ${city.trim()}, CA`
}

// Outbound link only: nothing is read from Google. Searches by name and place
// because stored Google place IDs do not prove the match is the right business.
export function googleReviewsHref(name:string,address:string|null|undefined,officeCity:string,shownCity:string) {
 const city=officeCity==='Service area only'?shownCity:officeCity
 const place=businessMapQuery(address??'',city)||`${city.trim()}, CA`
 return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name.trim()}, ${place}`)}`
}
