import { Link } from "react-router-dom"
import { ArrowLeft, Construction } from "lucide-react"

export function WorkerPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-8">
      <span className="mx-auto flex size-16 items-center justify-center rounded-3xl bg-sky text-royal">
        <Construction className="size-8" aria-hidden="true" />
      </span>
      <h1 className="mt-6 text-3xl font-extrabold text-navy">For station workers</h1>
      <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
        Worker login, trip updates and booking management are coming in the
        next step. This page is a placeholder for now.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-action px-6 font-bold text-white hover:bg-action-hover"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to home
      </Link>
    </main>
  )
}