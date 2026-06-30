import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, Bookmark, X } from "lucide-react";
import { useApp } from "../lib/store";
import { CATEGORIES } from "../data/listings";
import { ListingCard } from "../components/ListingCard";
import { ListingModal } from "../components/ListingModal";
import type { Category } from "../lib/types";

export function Discover() {
  const { listings, saved } = useApp();
  const [params, setParams] = useSearchParams();
  const initialCat = (params.get("cat") as Category) || "All";

  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>(initialCat);
  const [savedOnly, setSavedOnly] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return listings
      .filter((l) => l.status === "Live")
      .filter((l) => (cat === "All" ? true : l.category === cat))
      .filter((l) => (savedOnly ? saved.has(l.id) : true))
      .filter((l) => {
        if (!q) return true;
        return (
          l.title.toLowerCase().includes(q) ||
          l.blurb.toLowerCase().includes(q) ||
          l.neighbourhood.toLowerCase().includes(q) ||
          l.city.toLowerCase().includes(q) ||
          l.venue.toLowerCase().includes(q) ||
          l.tags.some((t) => t.toLowerCase().includes(q))
        );
      });
  }, [listings, query, cat, savedOnly, saved]);

  const selectCat = (c: string) => {
    setCat(c);
    if (c === "All") {
      params.delete("cat");
      setParams(params, { replace: true });
    } else {
      setParams({ cat: c }, { replace: true });
    }
  };

  const open = listings.find((l) => l.id === openId) ?? null;
  const hasFilters = query || cat !== "All" || savedOnly;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="flex flex-col gap-1">
        <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          Discover
        </h1>
        <p className="text-ink-mute">
          {results.length} {results.length === 1 ? "thing" : "things"} to do, hand-picked across the UK.
        </p>
      </header>

      {/* Search + saved toggle */}
      <div className="sticky top-16 z-30 -mx-4 mt-5 bg-paper/90 px-4 py-3 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:px-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-mute" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events, neighbourhoods, tags…"
              aria-label="Search discoveries"
              className="w-full rounded-full border border-paper-line bg-paper-card py-3 pl-11 pr-10 text-sm text-ink shadow-sm outline-none transition focus:border-clay-300"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-mute hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <button
            onClick={() => setSavedOnly((v) => !v)}
            aria-pressed={savedOnly}
            className={`inline-flex items-center justify-center gap-2 rounded-full border px-4 py-3 text-sm font-medium transition ${
              savedOnly
                ? "border-clay-500 bg-clay-500 text-white"
                : "border-paper-line bg-paper-card text-ink-soft hover:bg-paper"
            }`}
          >
            <Bookmark className="h-4 w-4" fill={savedOnly ? "currentColor" : "none"} />
            Saved ({saved.size})
          </button>
        </div>

        {/* Category pills */}
        <div className="mt-3 flex items-center gap-2">
          <SlidersHorizontal className="hidden h-4 w-4 shrink-0 text-ink-mute sm:block" />
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {["All", ...CATEGORIES].map((c) => (
              <button
                key={c}
                onClick={() => selectCat(c)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                  cat === c
                    ? "bg-ink text-paper"
                    : "bg-paper-card text-ink-soft ring-1 ring-paper-line hover:bg-paper"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      {results.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((l, i) => (
            <ListingCard key={l.id} listing={l} onOpen={setOpenId} index={i} />
          ))}
        </div>
      ) : (
        <div className="mt-16 flex flex-col items-center text-center">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-paper-line/50 text-ink-mute">
            <Search className="h-7 w-7" />
          </div>
          <h3 className="mt-4 font-display text-xl font-semibold text-ink">
            Nothing here yet
          </h3>
          <p className="mt-1 max-w-sm text-sm text-ink-mute">
            {savedOnly
              ? "You haven't saved anything in this category. Tap the bookmark on a card to keep it here."
              : "No discoveries match those filters. Try widening your search."}
          </p>
          {hasFilters && (
            <button
              onClick={() => {
                setQuery("");
                selectCat("All");
                setSavedOnly(false);
              }}
              className="mt-5 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:bg-ink-soft"
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      <ListingModal listing={open} onClose={() => setOpenId(null)} />
    </div>
  );
}
