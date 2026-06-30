import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  ListChecks,
  Users,
  BarChart3,
  Settings,
  Plus,
  Search,
  TrendingUp,
  Bookmark,
  UserPlus,
  Eye,
  Pencil,
  Trash2,
  X,
  ArrowUpRight,
  Bell,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { useApp } from "../lib/store";
import { engagement, CATEGORIES } from "../data/listings";
import { Logo } from "../components/Logo";
import type { Category, Listing } from "../lib/types";

const navItems = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: ListChecks, label: "Listings" },
  { icon: Users, label: "Audience" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Settings, label: "Settings" },
];

const statusStyles: Record<Listing["status"], string> = {
  Live: "bg-moss-500/10 text-moss-600 ring-moss-500/20",
  Review: "bg-clay-500/10 text-clay-700 ring-clay-500/20",
  Draft: "bg-ink/5 text-ink-mute ring-ink/10",
};

export function Admin() {
  const { listings, addListing, removeListing, updateStatus } = useApp();
  const [drawer, setDrawer] = useState(false);
  const [q, setQ] = useState("");

  const totals = useMemo(() => {
    const totalSaves = listings.reduce((s, l) => s + l.saves, 0);
    return {
      listings: listings.length,
      live: listings.filter((l) => l.status === "Live").length,
      saves: totalSaves,
    };
  }, [listings]);

  const stats = [
    { label: "Total listings", value: totals.listings.toString(), delta: "+3 this week", icon: ListChecks, tone: "text-clay-600" },
    { label: "Active users", value: "8,742", delta: "+12.4%", icon: Users, tone: "text-moss-600" },
    { label: "Saves this week", value: "5,320", delta: "+18.9%", icon: Bookmark, tone: "text-clay-600" },
    { label: "New signups", value: "703", delta: "+9.1%", icon: UserPlus, tone: "text-moss-600" },
  ];

  const filtered = listings.filter(
    (l) =>
      !q ||
      l.title.toLowerCase().includes(q.toLowerCase()) ||
      l.city.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-paper">
      <div className="mx-auto flex max-w-[1400px]">
        {/* Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-paper-line bg-paper-card px-4 py-5 lg:flex">
          <Logo />
          <p className="mt-1 pl-10 text-2xs font-semibold uppercase tracking-wider text-clay-500">
            Operator console
          </p>
          <nav className="mt-7 space-y-1">
            {navItems.map((n) => (
              <button
                key={n.label}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  n.active
                    ? "bg-ink text-paper"
                    : "text-ink-soft hover:bg-paper"
                }`}
              >
                <n.icon className="h-[18px] w-[18px]" />
                {n.label}
              </button>
            ))}
          </nav>
          <div className="mt-auto rounded-xl bg-gradient-to-br from-clay-500 to-clay-700 p-4 text-white">
            <p className="text-sm font-semibold">NowNook Pro</p>
            <p className="mt-1 text-xs text-clay-50/90">
              Unlock audience segments and scheduled publishing.
            </p>
            <button className="mt-3 w-full rounded-lg bg-white/15 py-2 text-xs font-semibold backdrop-blur transition hover:bg-white/25">
              Upgrade workspace
            </button>
          </div>
        </aside>

        {/* Main */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {/* Top bar */}
          <div className="flex flex-wrap items-center gap-3">
            <div>
              <h1 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                Good morning, Tobias
              </h1>
              <p className="text-sm text-ink-mute">
                Here's what's happening across NowNook today.
              </p>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <button
                className="grid h-10 w-10 place-items-center rounded-full border border-paper-line bg-paper-card text-ink-soft transition hover:bg-paper"
                aria-label="Notifications"
              >
                <Bell className="h-[18px] w-[18px]" />
              </button>
              <button
                onClick={() => setDrawer(true)}
                className="inline-flex items-center gap-2 rounded-full bg-clay-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-clay-600"
              >
                <Plus className="h-4 w-4" /> Add listing
              </button>
            </div>
          </div>

          {/* Stat cards */}
          <div className="mt-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="animate-fade-up rounded-2xl border border-paper-line bg-paper-card p-4 shadow-card"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="flex items-center justify-between">
                  <span className={`grid h-9 w-9 place-items-center rounded-lg bg-paper ${s.tone}`}>
                    <s.icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-moss-600">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {s.delta}
                  </span>
                </div>
                <p className="mt-3 font-display text-2xl font-semibold text-ink">{s.value}</p>
                <p className="text-sm text-ink-mute">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-paper-line bg-paper-card p-5 shadow-card lg:col-span-2">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-lg font-semibold text-ink">Engagement</h2>
                  <p className="text-sm text-ink-mute">Views &amp; saves, last 7 days</p>
                </div>
                <span className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink-soft ring-1 ring-paper-line">
                  This week
                </span>
              </div>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={engagement} margin={{ left: -18, right: 8, top: 8 }}>
                    <defs>
                      <linearGradient id="gv" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#C75B30" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="#C75B30" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gs" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3F5A38" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#3F5A38" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E7E1D7" vertical={false} />
                    <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: "#6B6259", fontSize: 12 }} />
                    <YAxis tickLine={false} axisLine={false} tick={{ fill: "#6B6259", fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 12,
                        border: "1px solid #E7E1D7",
                        fontSize: 13,
                        boxShadow: "0 8px 24px -12px rgba(20,17,15,0.25)",
                      }}
                    />
                    <Area type="monotone" dataKey="views" stroke="#C75B30" strokeWidth={2.5} fill="url(#gv)" name="Views" />
                    <Area type="monotone" dataKey="saves" stroke="#3F5A38" strokeWidth={2.5} fill="url(#gs)" name="Saves" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-2xl border border-paper-line bg-paper-card p-5 shadow-card">
              <h2 className="font-display text-lg font-semibold text-ink">New signups</h2>
              <p className="text-sm text-ink-mute">Daily, last 7 days</p>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={engagement} margin={{ left: -22, right: 4, top: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E7E1D7" vertical={false} />
                    <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: "#6B6259", fontSize: 12 }} />
                    <YAxis tickLine={false} axisLine={false} tick={{ fill: "#6B6259", fontSize: 12 }} />
                    <Tooltip
                      cursor={{ fill: "#F7F4EF" }}
                      contentStyle={{ borderRadius: 12, border: "1px solid #E7E1D7", fontSize: 13 }}
                    />
                    <Bar dataKey="signups" fill="#D9764B" radius={[6, 6, 0, 0]} name="Signups" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Listings table */}
          <div className="mt-5 rounded-2xl border border-paper-line bg-paper-card shadow-card">
            <div className="flex flex-wrap items-center gap-3 border-b border-paper-line p-4">
              <h2 className="font-display text-lg font-semibold text-ink">Manage listings</h2>
              <span className="rounded-full bg-paper px-2.5 py-0.5 text-xs font-semibold text-ink-soft ring-1 ring-paper-line">
                {filtered.length}
              </span>
              <div className="relative ml-auto w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Filter listings…"
                  aria-label="Filter listings"
                  className="w-full rounded-full border border-paper-line bg-paper py-2 pl-9 pr-3 text-sm outline-none focus:border-clay-300"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead>
                  <tr className="border-b border-paper-line text-2xs font-semibold uppercase tracking-wider text-ink-mute">
                    <th className="px-4 py-3">Listing</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">City</th>
                    <th className="px-4 py-3">Saves</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((l) => (
                    <tr key={l.id} className="border-b border-paper-line/70 transition hover:bg-paper/50">
                      <td className="px-4 py-3">
                        <p className="font-medium text-ink line-clamp-1">{l.title}</p>
                        <p className="text-xs text-ink-mute">{l.venue}</p>
                      </td>
                      <td className="px-4 py-3 text-ink-soft">{l.category}</td>
                      <td className="px-4 py-3 text-ink-soft">{l.city}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 text-ink-soft">
                          <Eye className="h-3.5 w-3.5 text-ink-mute" />
                          {l.saves.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() =>
                            updateStatus(
                              l.id,
                              l.status === "Live" ? "Draft" : "Live"
                            )
                          }
                          className={`rounded-full px-2.5 py-1 text-2xs font-semibold uppercase tracking-wide ring-1 transition ${statusStyles[l.status]}`}
                          title="Toggle status"
                        >
                          {l.status}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            className="grid h-8 w-8 place-items-center rounded-lg text-ink-mute transition hover:bg-paper hover:text-ink"
                            aria-label={`Edit ${l.title}`}
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => removeListing(l.id)}
                            className="grid h-8 w-8 place-items-center rounded-lg text-ink-mute transition hover:bg-clay-50 hover:text-clay-600"
                            aria-label={`Delete ${l.title}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-mute hover:text-clay-600"
          >
            View live site <ArrowUpRight className="h-4 w-4" />
          </Link>
        </main>
      </div>

      {drawer && <AddDrawer onClose={() => setDrawer(false)} onAdd={addListing} />}
    </div>
  );
}

function AddDrawer({
  onClose,
  onAdd,
}: {
  onClose: () => void;
  onAdd: ReturnType<typeof useApp>["addListing"];
}) {
  const [title, setTitle] = useState("");
  const [venue, setVenue] = useState("");
  const [city, setCity] = useState("London");
  const [category, setCategory] = useState<Category>("Live Music");
  const [price, setPrice] = useState("Free");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      title: title || "Untitled listing",
      blurb: "A new cultural discovery, freshly added.",
      description:
        "Full details for this listing will appear here once published. Added via the NowNook operator console.",
      category,
      venue: venue || "TBC",
      neighbourhood: "Central",
      city,
      startsAt: "Coming soon",
      priceLabel: price || "Free",
      tags: ["New"],
      imageSeed: title || "new-listing",
      status: "Draft",
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-ink/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="flex h-full w-full max-w-md animate-fade-up flex-col bg-paper-card shadow-lift"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-paper-line p-5">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">New listing</h2>
            <p className="text-sm text-ink-mute">Add a discovery to the network.</p>
          </div>
          <button
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full text-ink-mute hover:bg-paper hover:text-ink"
            aria-label="Close drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={submit} className="flex-1 space-y-4 overflow-y-auto p-5">
          <Labeled label="Title">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Rooftop Jazz at Dusk"
              required
              className="w-full rounded-xl border border-paper-line bg-paper px-3 py-2.5 text-sm outline-none focus:border-clay-300"
            />
          </Labeled>
          <Labeled label="Venue">
            <input
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              placeholder="e.g. The Glasshouse"
              className="w-full rounded-xl border border-paper-line bg-paper px-3 py-2.5 text-sm outline-none focus:border-clay-300"
            />
          </Labeled>
          <div className="grid grid-cols-2 gap-3">
            <Labeled label="City">
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-paper-line bg-paper px-3 py-2.5 text-sm outline-none focus:border-clay-300"
              >
                {["London", "Manchester", "Edinburgh", "Birmingham", "Newcastle"].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Labeled>
            <Labeled label="Price">
              <input
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Free, £12…"
                className="w-full rounded-xl border border-paper-line bg-paper px-3 py-2.5 text-sm outline-none focus:border-clay-300"
              />
            </Labeled>
          </div>
          <Labeled label="Category">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="w-full rounded-xl border border-paper-line bg-paper px-3 py-2.5 text-sm outline-none focus:border-clay-300"
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Labeled>
          <p className="rounded-xl bg-paper p-3 text-xs text-ink-mute ring-1 ring-paper-line">
            New listings are created as <strong>Draft</strong>. Toggle the status
            chip in the table to publish them live.
          </p>
        </form>

        <div className="flex gap-3 border-t border-paper-line p-5">
          <button
            onClick={onClose}
            className="flex-1 rounded-xl border border-paper-line bg-paper-card py-3 text-sm font-semibold text-ink-soft transition hover:bg-paper"
          >
            Cancel
          </button>
          <button
            onClick={submit}
            className="flex-1 rounded-xl bg-clay-500 py-3 text-sm font-semibold text-white transition hover:bg-clay-600"
          >
            Create listing
          </button>
        </div>
      </div>
    </div>
  );
}

function Labeled({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink-soft">{label}</span>
      {children}
    </label>
  );
}
