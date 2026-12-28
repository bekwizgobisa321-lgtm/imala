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

const API_URL = import.meta.env.VITE_API_URL ?? ""

export async function createBooking(details: Omit<Booking, "code" | "createdAt">): Promise<Booking> {
  let response: Response
  try {
    response = await fetch(`${API_URL}/api/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(details),
    })
  } catch {
    throw new Error("Can't reach the server. Check your connection and try again.")
  }

  const data = await response.json().catch(() => null)
  // The server explains what went wrong, for example "Not enough seats left"
  if (!response.ok) throw new Error(data?.error ?? "Booking failed. Please try again.")
  return data
}