import type { Partner } from "../types";
import type { SupporterIcon } from "../components/Icon";

// TODO: replace with the real sponsor and partner logos.
export const SPONSORS: Partner[] = [
  { name: "[Sponsor]", logoUrl: null, url: null },
  { name: "[Sponsor]", logoUrl: null, url: null },
  { name: "[Sponsor]", logoUrl: null, url: null },
];

export const PARTNERS: Partner[] = [
  { name: "[Partner]", logoUrl: null, url: null },
  { name: "[Partner]", logoUrl: null, url: null },
  { name: "[Partner]", logoUrl: null, url: null },
  { name: "[Partner]", logoUrl: null, url: null },
];

export const SUPPORTER_IMPACT: { icon: SupporterIcon; name: string; impact: string }[] = [
  { icon: "funding", name: "Funding", impact: "[Funding impact]" },
  { icon: "mentorship", name: "Mentorship", impact: "[Mentorship impact]" },
  { icon: "community", name: "Community", impact: "[Community impact]" },
];
