import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { listings as seedListings } from "../data/listings";
import type { Listing } from "./types";

interface User {
  name: string;
  email: string;
}

interface AppState {
  user: User | null;
  signIn: (email: string, name?: string) => void;
  signOut: () => void;
  saved: Set<string>;
  toggleSave: (id: string) => void;
  listings: Listing[];
  addListing: (l: Omit<Listing, "id" | "saves" | "createdAt">) => void;
  updateStatus: (id: string, status: Listing["status"]) => void;
  removeListing: (id: string) => void;
}

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [saved, setSaved] = useState<Set<string>>(new Set(["l-002", "l-007"]));
  const [listings, setListings] = useState<Listing[]>(seedListings);

  const signIn = useCallback((email: string, name?: string) => {
    const derived = name || email.split("@")[0].replace(/[._]/g, " ");
    const pretty = derived
      .split(" ")
      .filter(Boolean)
      .map((w) => w[0].toUpperCase() + w.slice(1))
      .join(" ");
    setUser({ name: pretty || "Guest", email });
  }, []);

  const signOut = useCallback(() => setUser(null), []);

  const toggleSave = useCallback((id: string) => {
    setSaved((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const addListing = useCallback(
    (l: Omit<Listing, "id" | "saves" | "createdAt">) => {
      setListings((prev) => [
        {
          ...l,
          id: "l-" + Math.random().toString(36).slice(2, 7),
          saves: 0,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ]);
    },
    []
  );

  const updateStatus = useCallback((id: string, status: Listing["status"]) => {
    setListings((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status } : l))
    );
  }, []);

  const removeListing = useCallback((id: string) => {
    setListings((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      user,
      signIn,
      signOut,
      saved,
      toggleSave,
      listings,
      addListing,
      updateStatus,
      removeListing,
    }),
    [user, signIn, signOut, saved, toggleSave, listings, addListing, updateStatus, removeListing]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp(): AppState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
