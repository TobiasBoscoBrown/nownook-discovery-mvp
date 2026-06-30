import { HashRouter, Routes, Route, useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { AppProvider } from "./lib/store";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Discover } from "./pages/Discover";
import { Auth } from "./pages/Auth";
import { Admin } from "./pages/Admin";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
      <span className="font-display text-6xl font-semibold text-clay-500">404</span>
      <h1 className="mt-3 font-display text-2xl font-semibold text-ink">
        This nook is empty
      </h1>
      <p className="mt-2 text-ink-mute">
        The page you were after has moved on. Let's get you back to the good stuff.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper hover:bg-ink-soft"
      >
        Back home
      </Link>
    </div>
  );
}

function Shell() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return (
      <Routes>
        <Route path="/admin" element={<Admin />} />
      </Routes>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/login" element={<Auth mode="login" />} />
          <Route path="/signup" element={<Auth mode="signup" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <ScrollToTop />
        <Shell />
      </HashRouter>
    </AppProvider>
  );
}
