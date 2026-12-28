import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export type Filter = "all" | "boarding" | "available" | "unavailable"

const chips: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "boarding", label: "Boarding now" },
  { value: "available", label: "Seats available" },
  { value: "unavailable", label: "Full or cancelled" },
]

interface Props {
  query: string
  filter: Filter
  onQueryChange: (query: string) => void
  onFilterChange: (filter: Filter) => void
}

export function SearchBar({ query, filter, onQueryChange, onFilterChange }: Props) {
  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <Input
          type="search"
          aria-label="Search destination"
          placeholder="Where are you going? e.g. Jimma"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          className="h-12 rounded-card bg-card pl-10 text-base"
        />
      </div>

      <div role="group" aria-label="Filter departures" className="flex flex-wrap gap-2">
        {chips.map((chip) => (
          <Button
            key={chip.value}
            type="button"
            variant={filter === chip.value ? "default" : "outline"}
            aria-pressed={filter === chip.value}
            onClick={() => onFilterChange(chip.value)}
            className="h-11 rounded-full px-4"
          >
            {chip.label}
          </Button>
        ))}
      </div>
    </div>
  )
}