import { Logo } from "./Logo";
import { Camera, MessageCircle, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-paper-line bg-paper">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-ink-mute">
            NowNook helps you find the culture worth leaving the house for —
            exhibitions, gigs, supper clubs and the good kind of trouble, across
            the UK.
          </p>
          <div className="mt-4 flex gap-2">
            {[Camera, MessageCircle, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="grid h-9 w-9 place-items-center rounded-full border border-paper-line text-ink-soft transition hover:bg-ink hover:text-paper"
                aria-label="Social link"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <FootCol
          title="Discover"
          items={["Tonight", "This weekend", "Near me", "Free things", "Save list"]}
        />
        <FootCol
          title="Company"
          items={["About", "For venues", "Careers", "Press", "Contact"]}
        />
      </div>
      <div className="border-t border-paper-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-ink-mute sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>&copy; {new Date().getFullYear()} NowNook Ltd. Made in the UK.</p>
          <p>MVP demo &middot; Privacy &middot; Terms</p>
        </div>
      </div>
    </footer>
  );
}

function FootCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-ink">{title}</h4>
      <ul className="mt-3 space-y-2">
        {items.map((i) => (
          <li key={i}>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="text-sm text-ink-mute transition hover:text-clay-600"
            >
              {i}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
