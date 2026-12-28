import { getDisplayStatus, isRunning } from "@/lib/status"
import type { Trip } from "@/types/trip"

export function SummaryStrip({ trips }: { trips: Trip[] }) {
  const destinations = [...new Set(trips.map((trip) => trip.destination))]
  const noCars = destinations.filter(
    (name) => !trips.some((trip) => trip.destination === name && isRunning(trip)),
  )

  const items = [
    { label: "Departures today", value: trips.filter(isRunning).length },
    { label: "Boarding now", value: trips.filter((t) => getDisplayStatus(t) === "boarding").length },
    { label: "Routes with no cars", value: noCars.length },
  ]

  return (
    <dl className="grid grid-cols-3 divide-x rounded-card border bg-card shadow-card">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col-reverse justify-end p-3">
          <dt className="text-xs text-muted-foreground">{item.label}</dt>
          <dd className="font-heading text-2xl font-bold">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}