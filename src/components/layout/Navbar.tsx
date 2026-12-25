import { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { Globe, Menu, X } from "lucide-react"

import { Logo } from "@/components/layout/Logo"
import { cn } from "@/lib/utils"

const links = [
  { to: "/", label: "Home" },
  { to: "/departures", label: "Departures" },
  { to: "/worker", label: "For station workers" },
]

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-colors",
    isActive
      ? "bg-sky text-royal"
      : "text-muted-foreground hover:bg-muted hover:text-ink",
  )

export function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header
      className="sticky top-0 z-50 border-b border-border/70 bg-white/85 backdrop-blur-md"
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
        <Link to="/" onClick={close} className="flex min-h-11 items-center rounded-lg">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <span className="hidden items-center gap-1.5 text-sm font-semibold text-muted-foreground sm:flex">
            <Globe className="size-4" aria-hidden="true" />
            <span className="sr-only">Language: </span>
            EN
          </span>

          <Link
            to="/departures"
            onClick={close}
            className="flex min-h-11 items-center rounded-full bg-action px-5 text-sm font-bold text-white transition-colors hover:bg-action-hover"
          >
            Find a bus
          </Link>

          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-full text-ink hover:bg-sky md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="flex flex-col gap-1 border-t border-border px-4 py-3 md:hidden"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              onClick={close}
              className={linkClass}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}