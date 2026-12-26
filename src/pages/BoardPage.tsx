import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { BeforeYouGoCard } from "@/components/ui/BeforeYouGoCard";
import { BoardSkeleton } from "@/components/ui/BoardSkeleton";
import { DepartureRow } from "@/components/ui/DepartureRow";
import { EmptyState } from "@/components/ui/EmptyState";
import { SearchBar, type Filter } from "@/components/ui/SearchBar";
import { SummaryStrip } from "@/components/ui/SummaryStrip";
import { Button } from "@/components/ui/button";
import { formatBoardDate, formatTime, formatTimeAgo } from "@/lib/format";
import { getDisplayStatus, isRunning } from "@/lib/status";
import { getTrips } from "@/services/tripsService";
import type { Trip } from "@/types/trip";

const matches: Record<Filter, (trip: Trip) => boolean> = {
  all: () => true,
  boarding: (trip) => getDisplayStatus(trip) === "boarding",
  available: (trip) => isRunning(trip) && trip.seatsLeft > 0,
  unavailable: (trip) => ["full", "cancelled"].includes(getDisplayStatus(trip)),
};

export function BoardPage() {
  const [searchParams] = useSearchParams();
  const { key: locationKey } = useLocation();
  const to = searchParams.get("to") ?? "";
  const [query, setQuery] = useState(to);
  const [filter, setFilter] = useState<Filter>("all");
  const [now, setNow] = useState(() => Date.now());
  const [lastKey, setLastKey] = useState(locationKey);

  // A link was clicked while the board was already open: apply its destination
  if (locationKey !== lastKey) {
    setLastKey(locationKey);
    setQuery(to);
    setFilter("all");
  }
  const {
    data: trips,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["trips"],
    queryFn: getTrips,
  });

  // Refresh the "x min ago" labels once a minute
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const search = query.trim().toLowerCase();
  const onRoute = (trips ?? []).filter((trip) =>
    trip.destination.toLowerCase().includes(search),
  );
  const visible = onRoute
    .filter(matches[filter])
    .sort((a, b) => Date.parse(a.departureTime) - Date.parse(b.departureTime));

  const latest = trips?.length
    ? new Date(
        Math.max(...trips.map((trip) => Date.parse(trip.updatedAt))),
      ).toISOString()
    : null;

  const clear = () => {
    setQuery("");
    setFilter("all");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <header className="mb-6 border-b pb-4">
        <p className="text-xs font-bold tracking-[0.18em] text-royal uppercase">
          Woliso Bus Station
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-navy">
          Departure Board
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {formatBoardDate(new Date(now))}
          {latest && ` · Board updated ${formatTimeAgo(latest, now)}`}
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-[1fr_20rem] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-6">
        {trips && (
          <div className="lg:col-start-2 lg:row-start-1">
            <SummaryStrip trips={trips} />
          </div>
        )}

        <main className="space-y-4 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <SearchBar
            query={query}
            filter={filter}
            onQueryChange={setQuery}
            onFilterChange={setFilter}
          />

          {trips ? (
            <section aria-label="Departures" className="space-y-3">
              <h2 className="sr-only">Departures</h2>
              <p className="sr-only" aria-live="polite">
                {visible.length} trips shown
              </p>
              {visible.length > 0 ? (
                visible.map((trip) => (
                  <div key={trip.id}>
                    <DepartureRow trip={trip} now={now} />
                    {isRunning(trip) && trip.seatsLeft > 0 && (
                      <div className="mt-2 flex justify-end">
                        <Link
                          to={`/book/${trip.id}`}
                          aria-label={`Book a seat to ${trip.destination} at ${formatTime(trip.departureTime)}`}
                          className="flex min-h-11 items-center rounded-full bg-action px-5 text-sm font-bold text-white hover:bg-action-hover"
                        >
                          Book a seat
                        </Link>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <EmptyState
                  title={
                    search && onRoute.length === 0
                      ? `No cars to ${query.trim()} today`
                      : "No trips match this filter"
                  }
                  onClear={clear}
                />
              )}
            </section>
          ) : isError ? (
            <div
              role="alert"
              className="rounded-card border bg-card p-6 text-center"
            >
              <p className="font-semibold">
                We couldn't load the station board.
              </p>
              <Button
                onClick={() => refetch()}
                disabled={isFetching}
                className="mt-4 h-11 px-4"
              >
                Try again
              </Button>
            </div>
          ) : (
            <BoardSkeleton />
          )}
        </main>

        <aside className="lg:col-start-2 lg:row-start-2">
          <BeforeYouGoCard />
        </aside>
      </div>
    </div>
  );
}
