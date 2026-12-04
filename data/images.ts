/** Royalty-free Unsplash imagery for the marketing site. */

export const heroImage = {
  src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=2400&q=80",
  alt: "Friends laughing together outdoors on a sunny day",
};

export type MomentImage = {
  src: string;
  alt: string;
  label: string;
  setting: "indoor" | "outdoor";
};

export const momentImages: MomentImage[] = [
  {
    src: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=1200&q=80",
    alt: "Friends playing a board game around a table",
    label: "Board game night",
    setting: "indoor",
  },
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
    alt: "People sharing coffee at a bright cafe",
    label: "Coffee meetup",
    setting: "indoor",
  },
  {
    src: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
    alt: "Friends playing soccer on a sunny field",
    label: "Pickup sports",
    setting: "outdoor",
  },
  {
    src: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1200&q=80",
    alt: "Group walking on a sunny trail",
    label: "Neighborhood walk",
    setting: "outdoor",
  },
  {
    src: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=80",
    alt: "Musicians jamming together indoors",
    label: "Jam session",
    setting: "indoor",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
    alt: "Friends sharing a meal at a restaurant",
    label: "Food hangout",
    setting: "indoor",
  },
];
