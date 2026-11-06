// Content shapes returned by the API. Keep in sync with backend/src/types.ts.

export interface Stat {
  value: string;
  label: string;
  detail: string;
}

export type ProgramIcon = "chat" | "people" | "heart";

export interface Program {
  slug: string;
  name: string;
  description: string;
  icon: ProgramIcon;
  href: string;
}

export interface FeaturedEvent {
  name: string;
  takeaway: string;
  when: string;
  where: string;
  cost: string;
  imageUrl: string | null;
  signupUrl: string;
}

export interface Partner {
  name: string;
  logoUrl: string | null;
  url: string | null;
}

export interface GalleryPhoto {
  src: string | null;
  alt: string;
}
