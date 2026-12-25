import { Info } from "lucide-react"

export function BeforeYouGoCard() {
  return (
    <section className="rounded-card border bg-card p-4 shadow-card">
      <h2 className="flex items-center gap-2 font-bold">
        <Info className="size-5 text-brand" aria-hidden="true" />
        Before you go
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
        <li>Check when your trip was last updated.</li>
        <li>Arrive at least 20 minutes before departure.</li>
        <li>Bring cash for your fare.</li>
        <li>Times can change, so look again before leaving home.</li>
      </ul>
    </section>
  )
}