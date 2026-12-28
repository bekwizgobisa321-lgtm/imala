const TIME_ZONE = "Africa/Addis_Ababa"
const STALE_AFTER_MINUTES = 60

const timeFormat = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: TIME_ZONE,
})

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: TIME_ZONE,
})

export function formatTime(iso: string): string {
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? "—" : timeFormat.format(date)
}

export function formatBoardDate(date: Date = new Date()): string {
  return dateFormat.format(date)
}

export function formatPrice(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) return "Ask at station"
  return `${amount.toLocaleString("en-US")} ETB`
}

/** Whole minutes since a time, or null if the time is invalid. */
export function minutesSince(iso: string, now = Date.now()): number | null {
  const then = new Date(iso).getTime()
  if (Number.isNaN(then)) return null
  // A device clock that runs behind must not produce negative ages
  return Math.max(0, Math.floor((now - then) / 60_000))
}

export function formatTimeAgo(iso: string, now = Date.now()): string {
  const minutes = minutesSince(iso, now)
  if (minutes === null) return "at an unknown time"
  if (minutes < 1) return "just now"
  if (minutes < 60) return `${minutes} min ago`

  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} h ago`

  const days = Math.floor(hours / 24)
  return days === 1 ? "1 day ago" : `${days} days ago`
}

/** Unknown update times count as outdated, to be safe. */
export function isStale(iso: string, now = Date.now()): boolean {
  const minutes = minutesSince(iso, now)
  return minutes === null || minutes > STALE_AFTER_MINUTES
}
