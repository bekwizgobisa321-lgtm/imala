import { TriangleAlert } from "lucide-react"
import { StatusPill } from "./StatusPill"

import { formatPrice, formatTime, formatTimeAgo, isStale } from "@/lib/format"
import { getDisplayStatus, isRunning } from "@/lib/status"
import type { Trip } from "@/types/trip"

export function DepartureRow({ trip, now }: { trip: Trip; now: number }) {
  const running = isRunning(trip)
  const stale = isStale(trip.updatedAt, now)

  return (
    <article className="rounded-card border bg-card p-4 shadow-card transition-colors hover:border-brand/40 md:grid md:grid-cols-[7rem_1fr_7rem] md:gap-4">
      <time dateTime={trip.departureTime} className="font-heading text-3xl font-bold md:text-2xl">
        {formatTime(trip.departureTime)}
      </time>

      <div className="mt-2 space-y-2 md:mt-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-semibold">
            {trip.origin} to {trip.destination}
          </h3>
          <StatusPill status={getDisplayStatus(trip)} />
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-medium">
            {running ? `${trip.seatsLeft} of ${trip.totalSeats} seats left` : "No seats on this trip"}
          </p>
          <p className="font-heading text-lg font-bold">{formatPrice(trip.priceEtb)}</p>
        </div>

        {running && (
          <p className="text-sm text-muted-foreground">
            <span className="capitalize">{trip.vehicleType}</span> {trip.vehicleCode} · Gate {trip.gate}
          </p>
        )}

        <p className="text-sm text-muted-foreground">Updated {formatTimeAgo(trip.updatedAt, now)}</p>

        {stale && (
          <p className="flex items-center gap-2 text-sm font-medium text-delay-ink">
            <TriangleAlert className="size-4 shrink-0 text-delay" aria-hidden="true" />
            May be outdated — check before you go.
          </p>
        )}
      </div>

      <div className="hidden md:block" aria-hidden="true" />
    </article>
  )
}