// Temporary storage in this browser, until the Node.js + MongoDB backend exists.

// Mock only: no money moves. demo_paid must never be treated as a real payment.
export type PaymentStatus = "cash_at_station" | "demo_paid"

export type Booking = {
  code: string
  tripId: string
  name: string
  phone: string
  seats: number
  paymentStatus: PaymentStatus
  createdAt: string
}

const STORAGE_KEY = "imala-bookings"
// No 0/O or 1/I, so a code is easy to read aloud at the station
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"

function makeCode() {
  const random = crypto.getRandomValues(new Uint8Array(6))
  return "IM-" + Array.from(random, (n) => LETTERS[n % LETTERS.length]).join("")
}

function readBookings(): Booking[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]")
  } catch {
    return []
  }
}

export function createBooking(details: Omit<Booking, "code" | "createdAt">): Booking {
  const booking = { ...details, code: makeCode(), createdAt: new Date().toISOString() }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...readBookings(), booking]))
  } catch {
    // Storage can be blocked; the traveler still sees the code on screen
  }
  return booking
}