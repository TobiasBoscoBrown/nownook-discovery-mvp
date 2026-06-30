import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Search, Bookmark, LayoutGrid } from "lucide-react";
import { Logo } from "./Logo";
import { useApp } from "../lib/store";

const links = [
  { to: "/discover", label: "Discover" },
  { to: "/admin", label: "Admin" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, saved, signOut } = useApp();
  const loc = useLocation();

  return (
    <header className="sticky top-0 z-40 border-b border-paper-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="ml-4 hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-ink text-paper"
                    : "text-ink-soft hover:bg-paper-line/60"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-2 md:flex">
          <Link
            to="/discover"
            className="grid h-10 w-10 place-items-center rounded-full text-ink-soft transition hover:bg-paper-line/60"
            aria-label="Search discoveries"
          >
            <Search className="h-5 w-5" />
          </Link>
          <Link
            to="/discover"
            className="relative grid h-10 w-10 place-items-center rounded-full text-ink-soft transition hover:bg-paper-line/60"
            aria-label={`Saved listings (${saved.size})`}
          >
            <Bookmark className="h-5 w-5" />
            {saved.size > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-clay-500 px-1 text-2xs font-bold text-white">
                {saved.size}
              </span>
            )}
          </Link>
          {user ? (
            <div className="flex items-center gap-2 pl-1">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-moss-500 text-sm font-semibold text-white">
                {user.name.slice(0, 1)}
              </span>
              <button
                onClick={signOut}
                className="text-sm font-medium text-ink-mute hover:text-ink"
              >
                Sign out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-full bg-clay-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-clay-600"
            >
              Sign in
            </Link>
          )}
        </div>

        <button
          className="ml-auto grid h-10 w-10 place-items-center rounded-full text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="animate-fade-up border-t border-paper-line bg-paper px-4 pb-6 pt-2 md:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-base font-medium ${
                loc.pathname === l.to ? "bg-ink text-paper" : "text-ink-soft"
              }`}
            >
              <LayoutGrid className="h-5 w-5" />
              {l.label}
            </Link>
          ))}
          <div className="mt-3 border-t border-paper-line pt-3">
            {user ? (
              <button
                onClick={() => {
                  signOut();
                  setOpen(false);
                }}
                className="w-full rounded-xl bg-paper-line/60 px-3 py-3 text-left text-base font-medium text-ink"
              >
                Sign out ({user.name})
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="block rounded-xl bg-clay-500 px-3 py-3 text-center text-base font-semibold text-white"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
