import { Badge } from "@/components/ui/badge"
import type { DisplayStatus } from "@/lib/status"

const styles: Record<DisplayStatus, { label: string; text: string; dot: string }> = {
  scheduled: { label: "Scheduled", text: "text-foreground", dot: "bg-muted-foreground" },
  boarding: { label: "Boarding", text: "text-brand", dot: "bg-brand" },
  delayed: { label: "Delayed", text: "text-delay-ink", dot: "bg-delay" },
  full: { label: "Full", text: "text-full", dot: "bg-full" },
  cancelled: { label: "Cancelled", text: "text-full", dot: "bg-full" },
  no_service: { label: "No cars", text: "text-muted-foreground", dot: "bg-muted-foreground" },
}

export function StatusPill({ status }: { status: DisplayStatus }) {
  const style = styles[status]
  return (
    <Badge variant="outline" className={`h-7 gap-1.5 px-2.5 text-sm ${style.text}`}>
      <span className={`size-2 rounded-full ${style.dot}`} aria-hidden="true" />
      {style.label}
    </Badge>
  )
}