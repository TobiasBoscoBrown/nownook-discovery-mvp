export type Category =
  | "Exhibitions"
  | "Live Music"
  | "Theatre"
  | "Film"
  | "Food & Drink"
  | "Markets"
  | "Talks"
  | "Nightlife";

export interface Listing {
  id: string;
  title: string;
  blurb: string;
  description: string;
  category: Category;
  venue: string;
  neighbourhood: string;
  city: string;
  startsAt: string; // human label e.g. "Fri 4 Jul, 19:30"
  priceLabel: string; // "Free", "£12", "£18-£28"
  tags: string[];
  imageSeed: string;
  featured?: boolean;
  status: "Live" | "Draft" | "Review";
  saves: number;
  createdAt: string; // ISO
}

export interface EngagementPoint {
  label: string;
  views: number;
  saves: number;
  signups: number;
}
