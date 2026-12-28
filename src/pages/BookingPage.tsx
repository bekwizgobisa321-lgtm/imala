import { useEffect, useState, type FormEvent } from "react"
import { Link, useParams } from "react-router-dom"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { ArrowLeft, CircleCheck } from "lucide-react"

import { formatPrice, formatTime } from "@/lib/format"
import { isRunning } from "@/lib/status"
import { createBooking, type Booking, type PaymentStatus } from "@/services/bookingsService"
import { getTrips } from "@/services/tripsService"

const paymentOptions: { value: PaymentStatus; label: string; hint: string }[] = [
  { value: "cash_at_station", label: "Cash at the station", hint: "Pay when you arrive." },
  { value: "demo_paid", label: "Demo payment", hint: "Pretend to pay. No money is taken." },
]

const fieldClass = "mt-1.5 min-h-12 w-full rounded-xl border border-border bg-white px-3 text-base text-ink"

export function BookingPage() {
  const { tripId } = useParams()
  const { data: trips, isError } = useQuery({ queryKey: ["trips"], queryFn: getTrips })
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [seats, setSeats] = useState(1)
  const [payment, setPayment] = useState<PaymentStatus>("cash_at_station")
  const [error, setError] = useState("")
  const [booking, setBooking] = useState<Booking | null>(null)
  const [sending, setSending] = useState(false)
  const queryClient = useQueryClient()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const trip = trips?.find((item) => String(item.id) === tripId)
  const canBook = trip !== undefined && isRunning(trip) && trip.seatsLeft > 0

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const cleanName = name.trim()
    const cleanPhone = phone.replace(/[\s-]/g, "")

    if (cleanName.length < 2) return setError("Enter your full name.")
    // Ethiopian mobile numbers: 09..., 07..., +2519... or +2517...
    if (!/^(\+251|0)[79]\d{8}$/.test(cleanPhone)) {
      return setError("Enter a phone number like 0912345678.")
    }

    setError("")
    setSending(true)
    try {
      const count = Math.min(seats, trip?.seatsLeft ?? seats)
      setBooking(
        await createBooking({ tripId: String(tripId), name: cleanName, phone: cleanPhone, seats: count, paymentStatus: payment }),
      )
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "Booking failed. Please try again.")
    } finally {
      setSending(false)
      // Fetch the new seat count
      queryClient.invalidateQueries({ queryKey: ["trips"] })
    }
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-8 sm:px-8">
      <Link to="/departures" className="inline-flex min-h-11 items-center gap-2 font-bold text-royal hover:underline">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to departures
      </Link>

      {!trips ? (
        <p className="mt-6 text-muted-foreground" role="status">
          {isError ? "We couldn't load this trip. Please try again." : "Loading trip..."}
        </p>
      ) : !trip || (!canBook && !booking) ? (
        <p className="mt-6 rounded-2xl border border-border bg-white p-6 font-semibold shadow-card">
          This trip can't be booked. Choose another departure.
        </p>
      ) : (
        <div className="mt-4 rounded-3xl border border-border bg-white p-5 shadow-card sm:p-6">
          <p className="text-xs font-bold tracking-[0.18em] text-royal uppercase">
            {booking ? "Demo booking saved" : "Book your seat"}
          </p>
          <h1 className="mt-2 text-2xl font-extrabold text-navy">
            {trip.origin} to {trip.destination}
          </h1>
          <p className="mt-1 text-muted-foreground">
            Departs {formatTime(trip.departureTime)} · Gate {trip.gate} · {formatPrice(trip.priceEtb)} per seat
          </p>

          {booking ? (
            <div className="mt-6 text-center" role="status">
              <CircleCheck className="mx-auto size-10 text-boarding" aria-hidden="true" />
              <p className="mt-3 text-sm text-muted-foreground">Your booking code</p>
              <p className="mt-1 text-3xl font-extrabold tracking-widest text-ink">{booking.code}</p>
              <p className="mt-4 font-semibold text-ink">
                {booking.name} · {booking.seats} {booking.seats === 1 ? "seat" : "seats"} ·{" "}
                {formatPrice(trip.priceEtb * booking.seats)}
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                Take a screenshot and arrive 20 minutes early.
              </p>
              <p className="mt-3 font-bold text-ink">
                {booking.paymentStatus === "demo_paid" ? "Demo paid (no money taken)" : "Pay cash at the station"}
              </p>
              <p className="mt-3 rounded-xl bg-delayed-soft p-3 text-sm text-delayed">
                Student demo: saved in our database, but not a real station reservation.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="mt-6 space-y-4">
              <label className="block text-sm font-semibold text-ink">
                Full name
                <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={fieldClass} />
              </label>

              <label className="block text-sm font-semibold text-ink">
                Phone number
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder="0912345678" className={fieldClass} />
              </label>

              <label className="block text-sm font-semibold text-ink">
                Seats
                <select value={seats} onChange={(e) => setSeats(Number(e.target.value))} className={fieldClass}>
                  {Array.from({ length: Math.min(4, trip.seatsLeft) }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </label>

              <fieldset>
                <legend className="text-sm font-semibold text-ink">Payment</legend>
                <div className="mt-1.5 space-y-2">
                  {paymentOptions.map((option) => (
                    <label
                      key={option.value}
                      className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-border px-3 py-2 has-checked:border-bright has-checked:bg-sky"
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={option.value}
                        checked={payment === option.value}
                        onChange={() => setPayment(option.value)}
                        className="size-4 accent-action"
                      />
                      <span>
                        <span className="block text-sm font-bold text-ink">{option.label}</span>
                        <span className="block text-sm text-muted-foreground">{option.hint}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {error && (
                <p role="alert" className="rounded-xl bg-full-soft p-3 text-sm font-semibold text-full">
                  {error}
                </p>
              )}

              <button type="submit" disabled={sending} className="min-h-12 w-full rounded-full bg-action px-6 font-bold text-white hover:bg-action-hover disabled:opacity-60">
                {sending ? "Sending..." : `${payment === "demo_paid" ? "Simulate payment" : "Reserve"} · ${formatPrice(trip.priceEtb * seats)}`}
              </button>
              <p className="text-center text-sm text-muted-foreground">School demo: no real money is ever taken.</p>
            </form>
          )}
        </div>
      )}
    </main>
  )
}