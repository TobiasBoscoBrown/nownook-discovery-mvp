import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, Check } from "lucide-react";
import { Logo } from "../components/Logo";
import { useApp } from "../lib/store";
import { gradientFor, grain } from "../lib/images";

function SocialButtons() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {[
        { label: "Google", letter: "G" },
        { label: "Apple", letter: "" },
      ].map((s) => (
        <button
          key={s.label}
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-paper-line bg-paper-card px-4 py-3 text-sm font-medium text-ink transition hover:bg-paper"
        >
          <span className="grid h-5 w-5 place-items-center rounded-full bg-ink text-2xs font-bold text-paper">
            {s.letter || ""}
          </span>
          {s.label}
        </button>
      ))}
    </div>
  );
}

function Aside({ mode }: { mode: "login" | "signup" }) {
  const points =
    mode === "signup"
      ? ["Save the things you love", "Get a weekly edit for your city", "Bring friends to what you find"]
      : ["Pick up your saved list", "Tonight's picks, ready for you", "Across 5 UK cities and growing"];
  return (
    <div
      className="relative hidden overflow-hidden rounded-2xl p-8 text-paper lg:flex lg:flex-col lg:justify-between"
      style={{ backgroundImage: gradientFor("nownook-auth") }}
    >
      <div className="absolute inset-0" style={{ backgroundImage: grain }} />
      <div className="relative">
        <span className="font-display text-2xl font-semibold">NowNook</span>
        <p className="mt-3 max-w-xs font-display text-3xl font-semibold leading-tight">
          The culture worth leaving the house for.
        </p>
      </div>
      <ul className="relative space-y-3">
        {points.map((p) => (
          <li key={p} className="flex items-center gap-3 text-sm font-medium">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-white/20">
              <Check className="h-3.5 w-3.5" />
            </span>
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Auth({ mode }: { mode: "login" | "signup" }) {
  const { signIn } = useApp();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const isSignup = mode === "signup";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    signIn(email || "you@nownook.app", isSignup ? name : undefined);
    navigate("/discover");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <Aside mode={mode} />

        <div className="animate-fade-up rounded-2xl border border-paper-line bg-paper-card p-6 shadow-card sm:p-8">
          <div className="lg:hidden">
            <Logo />
          </div>
          <h1 className="mt-4 font-display text-3xl font-semibold text-ink lg:mt-0">
            {isSignup ? "Create your account" : "Welcome back"}
          </h1>
          <p className="mt-1 text-sm text-ink-mute">
            {isSignup
              ? "Start saving the culture around you."
              : "Sign in to pick up where you left off."}
          </p>

          <div className="mt-6">
            <SocialButtons />
          </div>

          <div className="my-6 flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-ink-mute">
            <span className="h-px flex-1 bg-paper-line" />
            or with email
            <span className="h-px flex-1 bg-paper-line" />
          </div>

          <form onSubmit={submit} className="space-y-4">
            {isSignup && (
              <Field
                id="name"
                label="Full name"
                icon={<User className="h-4 w-4" />}
                value={name}
                onChange={setName}
                placeholder="Alex Rivers"
                type="text"
                required
              />
            )}
            <Field
              id="email"
              label="Email"
              icon={<Mail className="h-4 w-4" />}
              value={email}
              onChange={setEmail}
              placeholder="you@example.com"
              type="email"
              required
            />
            <div>
              <label htmlFor="pwd" className="mb-1.5 block text-sm font-medium text-ink-soft">
                Password
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-mute">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  id="pwd"
                  type={show ? "text" : "password"}
                  value={pwd}
                  onChange={(e) => setPwd(e.target.value)}
                  placeholder={isSignup ? "Choose a strong password" : "Your password"}
                  required
                  className="w-full rounded-xl border border-paper-line bg-paper py-3 pl-10 pr-10 text-sm text-ink outline-none transition focus:border-clay-300 focus:bg-paper-card"
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  aria-label={show ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-mute hover:text-ink"
                >
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {!isSignup && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-ink-soft">
                  <input type="checkbox" className="h-4 w-4 rounded border-paper-line text-clay-500 focus:ring-clay-400" />
                  Remember me
                </label>
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="font-medium text-clay-600 hover:text-clay-700"
                >
                  Forgot password?
                </a>
              </div>
            )}

            <button
              type="submit"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-clay-500 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-clay-600 active:scale-[0.99]"
            >
              {isSignup ? "Create account" : "Sign in"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-ink-mute">
            {isSignup ? "Already have an account?" : "New to NowNook?"}{" "}
            <Link
              to={isSignup ? "/login" : "/signup"}
              className="font-semibold text-clay-600 hover:text-clay-700"
            >
              {isSignup ? "Sign in" : "Create one"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  icon,
  value,
  onChange,
  placeholder,
  type,
  required,
}: {
  id: string;
  label: string;
  icon: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-soft">
        {label}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-mute">
          {icon}
        </span>
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className="w-full rounded-xl border border-paper-line bg-paper py-3 pl-10 pr-3 text-sm text-ink outline-none transition focus:border-clay-300 focus:bg-paper-card"
        />
      </div>
    </div>
  );
}
