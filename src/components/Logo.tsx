import { Link } from "react-router-dom";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-2 ${className}`}
      aria-label="NowNook home"
    >
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-clay-400 transition-transform group-hover:-rotate-6">
        <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
          <path
            d="M9 22V10l7 8V10M22 10v12"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </span>
      <span className="font-display text-xl font-semibold tracking-tight text-ink">
        Now<span className="text-clay-500">Nook</span>
      </span>
    </Link>
  );
}
