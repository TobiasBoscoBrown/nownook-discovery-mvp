// Deterministic, attractive gradient placeholder for demo imagery.
// Maps a seed string to a stable pair of palette colours + angle.

const PALETTES: [string, string][] = [
  ["#C75B30", "#83381A"],
  ["#3F5A38", "#2F4429"],
  ["#1F2A44", "#0F1530"],
  ["#7A4B8F", "#3D2350"],
  ["#B5862E", "#6E4E12"],
  ["#2E6E6A", "#163E3B"],
  ["#A8481F", "#5A2410"],
  ["#3A5BA0", "#1F3266"],
  ["#8F3050", "#4F1628"],
  ["#4B6B2E", "#2A3E18"],
];

function hash(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h << 5) - h + seed.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

export function gradientFor(seed: string): string {
  const h = hash(seed);
  const [a, b] = PALETTES[h % PALETTES.length];
  const angle = (h % 6) * 30 + 110;
  return `linear-gradient(${angle}deg, ${a} 0%, ${b} 100%)`;
}

// A subtle data-URI noise/grain overlay so gradients read less flat.
export const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E\")";

export function initials(seed: string): string {
  return seed.slice(0, 2).toUpperCase();
}
