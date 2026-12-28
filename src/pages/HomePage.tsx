import { useMemo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  ArrowLeftRight,
  ArrowRight,
  BadgeCheck,
  BusFront,
  CalendarDays,
  ChevronRight,
  CircleCheck,
  Clock3,
  MapPin,
  RefreshCw,
  Search,
  ShieldCheck,
  TicketCheck,
  Users,
  Wallet,
} from "lucide-react"

import { sampleTrips } from "@/data/sampleTrips"
import { formatPrice, formatTime, formatTimeAgo } from "@/lib/format"
import { getDisplayStatus, isRunning, type DisplayStatus } from "@/lib/status"
import type { Trip } from "@/types/trip"

/*
  Imala home page.
  Layout style follows the reference Bekam chose (guzo.et): slim nav is in
  Navbar.tsx; here we build hero + centered search card, date chips, trust
  cues, popular routes, live preview, 3 steps, why Imala, worker panel,
  destination directory. All code, text, colors and assets are Imala's own:
  blue brand, Woliso station content, sampleTrips data.
*/

const statusLabel: Record<DisplayStatus, string> = {
  scheduled: "Scheduled",
  boarding: "Boarding",
  delayed: "Delayed",
  full: "Full",
  cancelled: "Cancelled",
  no_service: "No cars",
}

const statusClass: Record<DisplayStatus, string> = {
  scheduled: "bg-scheduled-soft text-scheduled",
  boarding: "bg-boarding-soft text-boarding",
  delayed: "bg-delayed-soft text-delayed",
  full: "bg-full-soft text-full",
  cancelled: "bg-full-soft text-full",
  no_service: "bg-scheduled-soft text-scheduled",
}

function toDateKey(date: Date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Addis_Ababa" }).format(date)
}

function nextDays(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() + i)
    return {
      key: toDateKey(date),
      weekday: new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(date),
      day: new Intl.DateTimeFormat("en-US", { day: "numeric" }).format(date),
    }
  })
}

export function HomePage() {
  const navigate = useNavigate()
  const days = useMemo(() => nextDays(7), [])
  const [destination, setDestination] = useState("")
  const [date, setDate] = useState(days[0].key)

  const destinations = useMemo(
    () => [...new Set(sampleTrips.map((t) => t.destination))],
    [],
  )

  const routes = useMemo(
    () =>
      destinations.map((name) => {
        const trips = sampleTrips
          .filter((t) => t.destination === name && isRunning(t))
          .sort((a, b) => Date.parse(a.departureTime) - Date.parse(b.departureTime))
        return {
          name,
          next: trips[0] as Trip | undefined,
          fromPrice: trips.length ? Math.min(...trips.map((t) => t.priceEtb)) : null,
          seats: trips.reduce((sum, t) => sum + t.seatsLeft, 0),
        }
      }),
    [destinations],
  )

  const preview = useMemo(
    () =>
      [...sampleTrips]
        .sort((a, b) => Date.parse(a.departureTime) - Date.parse(b.departureTime))
        .slice(0, 3),
    [],
  )

  const search = (event: React.FormEvent) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (destination.trim()) params.set("to", destination.trim())
    if (date) params.set("date", date)
    navigate(`/departures?${params.toString()}`)
  }

  return (
    <main>
      {/* ---------- Hero + search, Guzo-style ---------- */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky via-[#dceaff] to-white">
        {/* soft hills, drawn with SVG so no extra image is needed */}
        <svg
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 w-full text-royal/10"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path fill="currentColor" d="M0,224 C240,128 420,288 720,208 C1020,128 1200,256 1440,176 L1440,320 L0,320 Z" />
        </svg>

        <div className="relative mx-auto max-w-6xl px-4 pt-10 sm:px-8 sm:pt-14">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-royal uppercase">
                Woliso Bus Station
              </p>
              <h1 className="mt-3 text-4xl leading-tight font-extrabold text-navy sm:text-5xl">
                Know your bus before you leave home.
              </h1>
              <p className="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
                Check cars, departure times, seats left and fares at Woliso Bus
                Station, then book your seat from your phone and pay cash at
                the station.
              </p>
            </div>
            <img
              src="/images/hero-bus.jpg"
              alt="Blue Imala bus"
              className="aspect-[16/10] w-full rounded-3xl object-cover shadow-card"
            />
          </div>

          {/* centered frosted search card */}
          <form
            onSubmit={search}
            className="relative z-10 mx-auto mt-10 max-w-4xl rounded-3xl border border-white/70 bg-white/90 p-5 shadow-card backdrop-blur-md sm:p-6"
          >
            <h2 className="text-xl font-extrabold text-navy">Where do you want to go?</h2>

            <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto_1fr_1fr_auto] md:items-end">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">
                  Leaving from
                </span>
                <span className="flex min-h-12 items-center gap-2 rounded-xl border border-border bg-muted px-3 font-semibold text-ink">
                  <MapPin className="size-4 text-royal" aria-hidden="true" />
                  Woliso
                </span>
              </label>

              <span
                className="mx-auto hidden size-10 items-center justify-center rounded-full border border-border bg-white text-royal md:flex"
                aria-hidden="true"
              >
                <ArrowLeftRight className="size-4" />
              </span>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">
                  Destination
                </span>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="min-h-12 w-full rounded-xl border border-border bg-white px-3 font-semibold text-ink"
                >
                  <option value="">All destinations</option>
                  {destinations.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">
                  Departure date
                </span>
                <span className="relative block">
                  <CalendarDays
                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-royal"
                    aria-hidden="true"
                  />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="min-h-12 w-full rounded-xl border border-border bg-white pr-3 pl-9 font-semibold text-ink"
                  />
                </span>
              </label>

              <button
                type="submit"
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-action px-6 font-bold tracking-wide text-white uppercase transition-colors hover:bg-action-hover"
              >
                <Search className="size-4" aria-hidden="true" />
                Search
              </button>
            </div>

            {/* date chips */}
            <div className="mt-4 flex gap-2 overflow-x-auto pb-1" aria-label="Choose a day">
              {days.map((d) => (
                <button
                  key={d.key}
                  type="button"
                  onClick={() => setDate(d.key)}
                  aria-pressed={date === d.key}
                  className={
                    date === d.key
                      ? "min-w-14 rounded-xl bg-royal px-3 py-2 text-white"
                      : "min-w-14 rounded-xl border border-border bg-white px-3 py-2 text-ink hover:bg-sky"
                  }
                >
                  <span className="block text-[11px] font-semibold tracking-wide uppercase">
                    {d.weekday}
                  </span>
                  <span className="block text-base font-extrabold">{d.day}</span>
                </button>
              ))}
            </div>
          </form>

          {/* trust cues */}
          <ul className="relative z-10 mx-auto mt-6 grid max-w-4xl grid-cols-2 gap-3 pb-12 text-sm font-semibold text-navy lg:grid-cols-4">
            {[
              [RefreshCw, "Updated by station workers"],
              [Users, "Real seats left shown"],
              [Wallet, "Pay cash at the station"],
              [Clock3, "Arrive 20 minutes early"],
            ].map(([Icon, text]) => {
              const I = Icon as typeof RefreshCw
              return (
                <li key={text as string} className="flex items-center gap-2">
                  <I className="size-4 shrink-0 text-royal" aria-hidden="true" />
                  {text as string}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* ---------- Popular routes ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-royal uppercase">
              From Woliso
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-navy">Popular routes</h2>
            <p className="mt-2 text-muted-foreground">
              Tap a route to see today's departures, seats and fares.
            </p>
          </div>
          <Link
            to="/departures"
            className="flex min-h-11 items-center gap-1 font-bold text-royal hover:underline"
          >
            All departures <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {routes.map((route) => (
            <Link
              key={route.name}
              to={`/departures?to=${encodeURIComponent(route.name)}`}
              className="group rounded-2xl border border-border bg-white p-5 shadow-card transition hover:border-bright/50"
            >
              <span className="flex items-center justify-between">
                <BusFront className="size-6 text-royal" aria-hidden="true" />
                <ChevronRight
                  className="size-5 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-royal"
                  aria-hidden="true"
                />
              </span>
              <span className="mt-4 block text-lg font-extrabold text-ink">
                Woliso → {route.name}
              </span>
              <span className="mt-1 block text-sm text-muted-foreground">
                {route.next
                  ? `Next ${formatTime(route.next.departureTime)} · ${route.seats} seats left today`
                  : "No cars today"}
              </span>
              <span className="mt-3 block font-bold text-royal">
                {route.fromPrice ? `From ${formatPrice(route.fromPrice)}` : "Ask at station"}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- Live preview ---------- */}
      <section className="bg-sky/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8">
          <p className="text-xs font-bold tracking-[0.18em] text-royal uppercase">
            Today at the station
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-navy">Next departures</h2>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {preview.map((trip) => {
              const status = getDisplayStatus(trip)
              return (
                <article
                  key={trip.id}
                  className="rounded-2xl border border-border bg-white p-5 shadow-card"
                >
                  <div className="flex items-start justify-between gap-3">
                    <time className="text-2xl font-extrabold text-ink">
                      {formatTime(trip.departureTime)}
                    </time>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ${statusClass[status]}`}
                    >
                      {statusLabel[status]}
                    </span>
                  </div>
                  <h3 className="mt-2 font-bold text-ink">
                    {trip.origin} to {trip.destination}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {isRunning(trip)
                      ? `${trip.seatsLeft} of ${trip.totalSeats} seats left · Gate ${trip.gate}`
                      : "No seats on this trip"}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-extrabold text-royal">
                      {formatPrice(trip.priceEtb)}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Updated {formatTimeAgo(trip.updatedAt)}
                    </span>
                  </div>
                </article>
              )
            })}
          </div>

          <Link
            to="/departures"
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-action px-6 font-bold text-white hover:bg-action-hover"
          >
            See all departures <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-14 sm:px-8">
        <div className="text-center">
          <p className="text-xs font-bold tracking-[0.18em] text-royal uppercase">
            Simple steps
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-navy">How Imala works</h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            [Search, "1. Check departures", "See cars, times, seats left and fares before you travel to the station."],
            [TicketCheck, "2. Book your seat", "Reserve your seat online and get a booking code. No online payment."],
            [Wallet, "3. Pay at the station", "Arrive 20 minutes early, show your code, pay cash and travel."],
          ].map(([Icon, title, text]) => {
            const I = Icon as typeof Search
            return (
              <article
                key={title as string}
                className="rounded-2xl border border-border bg-white p-6 text-center shadow-card"
              >
                <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-sky text-royal">
                  <I className="size-7" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-ink">{title as string}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text as string}</p>
              </article>
            )
          })}
        </div>
      </section>

      {/* ---------- Why Imala ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-8">
        <p className="text-xs font-bold tracking-[0.18em] text-royal uppercase">Why Imala</p>
        <h2 className="mt-2 text-3xl font-extrabold text-navy">
          No more wasted trips to the station
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [CircleCheck, "Know before you go", "If there are no cars today, you know from home."],
            [Users, "Real seats left", "Every trip shows how many seats remain."],
            [RefreshCw, "Fresh updates", "Workers update trips and every card shows when."],
            [ShieldCheck, "Honest information", "Full, delayed and cancelled trips are marked clearly."],
          ].map(([Icon, title, text]) => {
            const I = Icon as typeof CircleCheck
            return (
              <article
                key={title as string}
                className="rounded-2xl border border-border bg-white p-5 shadow-card"
              >
                <I className="size-6 text-royal" aria-hidden="true" />
                <h3 className="mt-3 font-extrabold text-ink">{title as string}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text as string}</p>
              </article>
            )
          })}
        </div>
      </section>

      {/* ---------- For station workers ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-8">
        <div className="grid gap-8 rounded-3xl bg-navy p-6 text-white sm:p-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-bright uppercase">
              For station workers
            </p>
            <h2 className="mt-3 text-3xl font-extrabold">
              Keep travelers informed, without the crowd at the gate.
            </h2>
            <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
              {[
                "Update trips in seconds",
                "Manage seat bookings",
                "Mark full or cancelled",
                "See today's departures",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <BadgeCheck className="size-4 shrink-0 text-bright" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to="/worker"
              className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-action px-6 font-bold text-white hover:bg-action-hover"
            >
              Worker login <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/5 p-5" aria-hidden="true">
            <p className="text-sm font-bold">Today at Woliso</p>
            <div className="mt-4 space-y-3">
              {preview.map((trip) => (
                <div
                  key={trip.id}
                  className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3 text-sm"
                >
                  <span>
                    {formatTime(trip.departureTime)} · {trip.destination}
                  </span>
                  <span className="font-bold">
                    {isRunning(trip) ? `${trip.seatsLeft} seats` : statusLabel[getDisplayStatus(trip)]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Destination directory ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-8">
        <p className="text-xs font-bold tracking-[0.18em] text-royal uppercase">
          Destinations
        </p>
        <h2 className="mt-2 text-3xl font-extrabold text-navy">Where can I go from Woliso?</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {destinations.map((name) => (
            <Link
              key={name}
              to={`/departures?to=${encodeURIComponent(name)}`}
              className="flex min-h-11 items-center gap-2 rounded-full border border-border bg-white px-4 font-semibold text-ink hover:bg-sky hover:text-royal"
            >
              <MapPin className="size-4 text-royal" aria-hidden="true" />
              {name}
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}