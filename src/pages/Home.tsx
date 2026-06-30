import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, MapPin, Compass } from "lucide-react";
import { useApp } from "../lib/store";
import { CATEGORIES } from "../data/listings";
import { ListingCard } from "../components/ListingCard";
import { ListingModal } from "../components/ListingModal";
import { gradientFor, grain } from "../lib/images";

const CITIES = ["London", "Manchester", "Edinburgh", "Birmingham", "Newcastle"];

export function Home() {
  const { listings } = useApp();
  const [openId, setOpenId] = useState<string | null>(null);
  const featured = listings.filter((l) => l.featured).slice(0, 3);
  const fresh = listings.filter((l) => l.status === "Live").slice(0, 6);
  const open = listings.find((l) => l.id === openId) ?? null;

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-paper-line bg-paper-card px-3 py-1.5 text-xs font-medium text-ink-soft shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-clay-500" />
                Now live in 5 UK cities
              </span>
              <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                Discover the{" "}
                <span className="relative whitespace-nowrap text-clay-600">
                  culture
                  <svg
                    className="absolute -bottom-2 left-0 w-full text-clay-300"
                    viewBox="0 0 300 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 9C70 3 230 2 298 7"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                around you.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                The exhibitions, gigs, late openings, supper clubs and hidden
                corners worth your evening — handpicked, never a feed of noise.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/discover"
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper shadow-sm transition hover:bg-ink-soft active:scale-[0.98]"
                >
                  Start exploring
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 rounded-full border border-paper-line bg-paper-card px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-paper"
                >
                  Create an account
                </Link>
              </div>

              <div className="mt-8 flex items-center gap-2 text-sm text-ink-mute">
                <MapPin className="h-4 w-4 text-clay-500" />
                <span className="font-medium text-ink-soft">Browsing:</span>
                <div className="flex flex-wrap gap-1.5">
                  {CITIES.map((c, i) => (
                    <span
                      key={c}
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        i === 0
                          ? "bg-moss-500 text-white"
                          : "bg-paper-card text-ink-mute ring-1 ring-paper-line"
                      }`}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Hero collage */}
            <div className="relative hidden h-[420px] animate-fade-up lg:block" style={{ animationDelay: "120ms" }}>
              {featured.map((l, i) => {
                const pos = [
                  "left-0 top-0 w-[58%] h-[58%] rotate-[-4deg]",
                  "right-0 top-12 w-[46%] h-[52%] rotate-[5deg]",
                  "bottom-0 left-16 w-[52%] h-[46%] rotate-[2deg]",
                ][i];
                return (
                  <button
                    key={l.id}
                    onClick={() => setOpenId(l.id)}
                    className={`absolute overflow-hidden rounded-2xl border-4 border-paper-card shadow-lift transition-transform hover:z-10 hover:scale-[1.03] ${pos}`}
                    style={{ backgroundImage: gradientFor(l.imageSeed) }}
                    aria-label={`Open ${l.title}`}
                  >
                    <span className="absolute inset-0" style={{ backgroundImage: grain }} />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-left">
                      <span className="text-2xs font-semibold uppercase tracking-wider text-clay-200">
                        {l.category}
                      </span>
                      <span className="block text-sm font-semibold leading-tight text-white">
                        {l.title}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Category strip */}
        <div className="border-y border-paper-line bg-paper-card/60">
          <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-4 no-scrollbar sm:px-6 lg:px-8">
            {CATEGORIES.map((c) => (
              <Link
                key={c}
                to={`/discover?cat=${encodeURIComponent(c)}`}
                className="shrink-0 rounded-full border border-paper-line bg-paper-card px-4 py-2 text-sm font-medium text-ink-soft transition hover:border-clay-300 hover:bg-clay-50 hover:text-clay-700"
              >
                {c}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-clay-600">
              <Compass className="h-4 w-4" /> Editor's picks
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-ink">
              On our radar this week
            </h2>
          </div>
          <Link
            to="/discover"
            className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-ink hover:text-clay-600 sm:inline-flex"
          >
            See all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((l, i) => (
            <ListingCard key={l.id} listing={l} onOpen={setOpenId} index={i} />
          ))}
        </div>
      </section>

      {/* Value band */}
      <section className="bg-ink">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            { n: "01", t: "Curated, not crawled", d: "Every listing is chosen by a real person who'd actually go. No endless scroll, no SEO sludge." },
            { n: "02", t: "Built for the spontaneous", d: "Filter by tonight, this weekend, free, or near you. Decide in seconds, not tabs." },
            { n: "03", t: "Save it, share it, show up", d: "Bookmark what catches your eye and bring the people who'd love it too." },
          ].map((b) => (
            <div key={b.n} className="text-paper">
              <span className="font-display text-4xl font-light text-clay-400">{b.n}</span>
              <h3 className="mt-3 font-display text-xl font-semibold">{b.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-paper-line/80">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Fresh grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-semibold text-ink">
          Fresh discoveries
        </h2>
        <p className="mt-1 text-ink-mute">Just added across the network.</p>
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {fresh.map((l, i) => (
            <ListingCard key={l.id} listing={l} onOpen={setOpenId} index={i} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/discover"
            className="inline-flex items-center gap-2 rounded-full bg-clay-500 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-clay-600"
          >
            Explore everything <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <ListingModal listing={open} onClose={() => setOpenId(null)} />
    </div>
  );
}
