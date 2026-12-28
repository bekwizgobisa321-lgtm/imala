import { BusFront } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Props {
  title: string
  onClear: () => void
}

export function EmptyState({ title, onClear }: Props) {
  return (
    <div className="rounded-card border bg-card p-8 text-center shadow-card">
      <BusFront className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
      <h3 className="mt-3 text-lg font-semibold">{title}</h3>
      <Button variant="outline" onClick={onClear} className="mt-4 h-11 px-4">
        Clear search
      </Button>
    </div>
  )
}