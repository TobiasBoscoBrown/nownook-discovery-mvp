import { useEffect, useState } from "react";
import {
  X,
  MapPin,
  CalendarClock,
  Ticket,
  Share2,
  Check,
  Copy,
} from "lucide-react";
import type { Listing } from "../lib/types";
import { gradientFor, grain } from "../lib/images";
import { SaveButton } from "./SaveButton";

export function ListingModal({
  listing,
  onClose,
}: {
  listing: Listing | null;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!listing) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [listing, onClose]);

  if (!listing) return null;

  const share = async () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={listing.title}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-2xl animate-scale-in flex-col overflow-hidden rounded-t-xl2 bg-paper-card shadow-lift sm:rounded-xl2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 shrink-0 sm:h-64">
          <div
            className="absolute inset-0"
            style={{ backgroundImage: gradientFor(listing.imageSeed) }}
          />
          <div className="absolute inset-0" style={{ backgroundImage: grain }} />
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/55 to-transparent" />
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/85 text-ink backdrop-blur transition hover:bg-white"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-4 left-5 right-5">
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-2xs font-semibold uppercase tracking-wider text-ink">
              {listing.category}
            </span>
            <h2 className="mt-2 font-display text-2xl font-semibold leading-tight text-white drop-shadow sm:text-3xl">
              {listing.title}
            </h2>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Fact icon={<CalendarClock className="h-4 w-4" />} label="When" value={listing.startsAt} />
            <Fact
              icon={<MapPin className="h-4 w-4" />}
              label="Where"
              value={`${listing.venue}, ${listing.neighbourhood}`}
            />
            <Fact icon={<Ticket className="h-4 w-4" />} label="Price" value={listing.priceLabel} />
          </div>

          <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">
            {listing.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {listing.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink-mute ring-1 ring-paper-line"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 border-t border-paper-line bg-paper/60 p-4">
          <SaveButton id={listing.id} />
          <button
            onClick={share}
            className="inline-flex items-center gap-2 rounded-full border border-paper-line bg-white px-4 py-2.5 text-sm font-medium text-ink transition hover:bg-paper"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-moss-500" /> Link copied
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4" /> Share
              </>
            )}
          </button>
          <button className="ml-auto inline-flex items-center gap-2 rounded-full bg-clay-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-clay-600 active:scale-[0.98]">
            <Copy className="h-4 w-4" /> Get tickets
          </button>
        </div>
      </div>
    </div>
  );
}

function Fact({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-paper-line bg-paper/50 p-3">
      <p className="flex items-center gap-1.5 text-2xs font-semibold uppercase tracking-wider text-clay-600">
        {icon}
        {label}
      </p>
      <p className="mt-1 text-sm font-medium text-ink">{value}</p>
    </div>
  );
}

export type { Listing };
