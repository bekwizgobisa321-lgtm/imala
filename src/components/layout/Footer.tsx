import { Link } from "react-router-dom"
import { Logo } from "@/components/layout/Logo"

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <span className="inline-flex rounded-2xl bg-white px-3 py-2">
            <Logo height={40} />
          </span>
          <p className="mt-4 max-w-sm text-sm text-white/75">
            Imala helps travelers at Woliso Bus Station check departures and
            book seats before leaving home.
          </p>
        </div>

        <nav aria-label="Useful links">
          <h2 className="font-extrabold">Useful Links</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li><Link className="hover:text-white" to="/">Home</Link></li>
            <li><Link className="hover:text-white" to="/departures">Departures</Link></li>
            <li><Link className="hover:text-white" to="/worker">For station workers</Link></li>
          </ul>
        </nav>

        <nav aria-label="Popular routes">
          <h2 className="font-extrabold">Popular Routes</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            {["Addis Ababa", "Jimma", "Ambo", "Welkite", "Nekemte"].map((name) => (
              <li key={name}>
                <Link
                  className="hover:text-white"
                  to={`/departures?to=${encodeURIComponent(name)}`}
                >
                  Woliso to {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-extrabold">Station</h2>
          <p className="mt-4 text-sm text-white/75">
            Woliso Bus Station
            <br />
            Arrive 20 minutes before departure.
            <br />
            Pay cash at the station.
          </p>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4 py-4 text-xs text-white/65 sm:px-8">
          <span>© {new Date().getFullYear()} Imala</span>
          <span>Demo data for a student project. Not real station information.</span>
        </div>
      </div>
    </footer>
  )
}