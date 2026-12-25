import { Skeleton } from "@/components/ui/skeleton"

export function BoardSkeleton() {
  return (
    <div role="status" className="space-y-3">
      <p className="text-sm text-muted-foreground">Connecting to the station board...</p>
      {[1, 2, 3, 4].map((item) => (
        <Skeleton key={item} className="h-36 rounded-card" />
      ))}
    </div>
  )
}