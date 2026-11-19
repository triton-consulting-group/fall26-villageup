export interface Person {
  name: string;
  role: string;
}

// TODO: replace with the real roster.
export const DIRECTORS: Person[] = [
  { name: "[Director name]", role: "Board Chair" },
  { name: "[Director name]", role: "Treasurer" },
  { name: "[Director name]", role: "Secretary" },
  { name: "[Director name]", role: "Director" },
  { name: "[Director name]", role: "Director" },
];

export const ADVISORS: Person[] = [
  { name: "[Advisor name]", role: "Investor" },
  { name: "[Advisor name]", role: "Founder" },
  { name: "[Advisor name]", role: "Founder" },
  { name: "[Advisor name]", role: "Investor" },
];

export const TEAM: Person[] = [
  { name: "[Team member]", role: "Events" },
  { name: "[Team member]", role: "Marketing" },
  { name: "[Team member]", role: "Fundraising" },
  { name: "[Team member]", role: "Operations" },
  { name: "[Team member]", role: "Events" },
  { name: "[Team member]", role: "Marketing" },
];

export const ACADEMIC_PARTNERS = ["UC San Diego", "San Diego State University", "Point Loma Nazarene University"];
