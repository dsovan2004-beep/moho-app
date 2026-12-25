// Seasonal home page greeting. It stops by itself when January 2, 2027 starts in Pacific time.
const STARTS = Date.parse('2026-12-01T00:00:00-08:00')
const ENDS = Date.parse('2027-01-02T00:00:00-08:00')
export const showHolidayGreeting = (now: number = Date.now()) => now >= STARTS && now < ENDS
