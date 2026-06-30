import { MapPin, CalendarClock } from "lucide-react";
import type { Listing } from "../lib/types";
import { gradientFor, grain } from "../lib/images";
import { SaveButton } from "./SaveButton";

export function ListingCard({
  listing,
  onOpen,
  index = 0,
}: {
  listing: Listing;
  onOpen: (id: string) => void;
  index?: number;
}) {
  return (
    <article
      className="group flex animate-fade-up flex-col overflow-hidden rounded-xl2 border border-paper-line bg-paper-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
      style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
    >
      <button
        onClick={() => onOpen(listing.id)}
        className="relative block aspect-[4/3] w-full overflow-hidden text-left"
        aria-label={`Open ${listing.title}`}
      >
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
          style={{ backgroundImage: gradientFor(listing.imageSeed) }}
        />
        <div className="absolute inset-0" style={{ backgroundImage: grain }} />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-2xs font-semibold uppercase tracking-wider text-ink backdrop-blur">
          {listing.category}
        </span>
        <span className="absolute bottom-3 left-3 rounded-md bg-black/35 px-2 py-1 text-xs font-medium text-white backdrop-blur">
          {listing.priceLabel}
        </span>
      </button>

      <div className="relative flex flex-1 flex-col p-4">
        <div className="absolute -top-5 right-3">
          <SaveButton id={listing.id} />
        </div>
        <h3 className="pr-8 font-display text-lg font-semibold leading-snug text-ink">
          <button
            onClick={() => onOpen(listing.id)}
            className="text-left hover:text-clay-600"
          >
            {listing.title}
          </button>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-ink-mute">{listing.blurb}</p>

        <div className="mt-3 space-y-1.5 text-sm text-ink-soft">
          <p className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 shrink-0 text-clay-500" />
            <span className="truncate">
              {listing.venue} &middot; {listing.neighbourhood}, {listing.city}
            </span>
          </p>
          <p className="flex items-center gap-1.5">
            <CalendarClock className="h-4 w-4 shrink-0 text-clay-500" />
            {listing.startsAt}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {listing.tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded-full bg-paper px-2 py-0.5 text-2xs font-medium text-ink-mute ring-1 ring-paper-line"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
