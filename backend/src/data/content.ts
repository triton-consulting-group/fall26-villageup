import type { FeaturedEvent, GalleryPhoto, Partner, Program, Stat } from "../types.js";

// Site content. This is the one place to edit copy until a CMS or database
// is added. Bracketed text is placeholder copy still waiting on VillageUp.

// Figures from the 2025 Village Up Impact Report.
export const stats: Stat[] = [
  {
    value: "37",
    label: "founders and supporters amplified",
    detail: "in 2025, 78% of them founders or co-founders",
  },
  {
    value: "23",
    label: "partner organizations",
    detail: "universities, companies and community groups",
  },
  {
    value: "84%",
    label: "women among founders we served",
    detail: "and 68% people of color, in 2025",
  },
];

export const programs: Program[] = [
  {
    slug: "real-talk",
    name: "Real Talk",
    description:
      "Honest conversations between diverse founders, industry leaders and community members on systemic barriers, mental wellness and access to resources.",
    icon: "chat",
    href: "/what-we-do#real-talk",
  },
  {
    slug: "community-mixers",
    name: "Community mixers",
    description:
      "Networking nights that bring established and aspiring founders, talent and students together to build relationships that last.",
    icon: "people",
    href: "/what-we-do#community-mixers",
  },
  {
    slug: "founder-wellness",
    name: "Founder Wellness",
    description:
      "Workshops and a founder cohort focused on the mental health side of building a company.",
    icon: "heart",
    href: "/what-we-do#founder-wellness",
  },
  {
    slug: "elevateher",
    name: "ElevateHer",
    description: "[Short description of the ElevateHer series for women founders]",
    icon: "heart",
    href: "/what-we-do#elevateher",
  },
];

export const featuredEvent: FeaturedEvent = {
  name: "[Event name]",
  takeaway: "[One-line takeaway from the event]",
  when: "[DATE, TIME]",
  where: "[VENUE]",
  cost: "[FREE / PRICE]",
  imageUrl: null,
  signupUrl: "https://linktr.ee/Villageupsd",
};

// Names from VillageUp's current Sponsors page. Swap logoUrl in as logos arrive.
export const partners: Partner[] = [
  "Chase for Business",
  "5th Quarter Consulting",
  "County of San Diego",
  "City Heights CDC",
  "MyPoint Credit Union",
  "Radicle Law",
  "Stella",
  "FounderFuego",
  "Inclusion Geeks",
  "Ignite by BBB",
  "Curia Collective",
  "UC San Diego",
].map((name) => ({ name, logoUrl: null, url: null }));

export const gallery: GalleryPhoto[] = Array.from({ length: 8 }, (_, i) => ({
  src: null,
  alt: `[Program photo ${i + 1}]`,
}));
