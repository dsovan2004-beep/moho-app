const NO_HOURS = /^(?:n\/?a|none|unknown|tbd|not (?:listed|available|provided)|hours (?:not listed|unavailable|unknown)|[-–—.]+)$/i
const DAY = /^(?:mon|tue|wed|thu|fri|sat|sun|daily|every ?day|weekday|weekend|holiday|m[-–]f\b)/i
const TIME = /\d|closed|open|appointment/i

/**
 * The hours column is free text. Split it into one line per day group, keeping split shifts
 * ("9am-12pm, 1pm-5pm") and day lists ("Mon, Wed, Fri 9am-5pm") together.
 * Shown as written: it never claims a place is open now.
 */
export function listingHours(hours?: string | null): string[] {
  const text = hours?.replace(/[ \t]+/g, ' ').trim() ?? ''
  if (!text || NO_HOURS.test(text)) return []
  return text.split(/[;|\n]+/).flatMap(group => {
    const lines: string[] = []
    for (const part of group.split(',').map(item => item.trim()).filter(Boolean)) {
      const last = lines.length - 1
      if (last < 0 || (DAY.test(part) && TIME.test(lines[last]))) lines.push(part)
      else lines[last] += `, ${part}`
    }
    return lines
  })
}
