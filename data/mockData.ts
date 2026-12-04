import {
  Handshake,
  MapPin,
  Search,
  UserPlus,
  type LucideIcon,
} from "lucide-react";

export type HowItWorksStep = {
  step: number;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const howItWorksSteps: HowItWorksStep[] = [
  {
    step: 1,
    title: "Open the map",
    description:
      "See live quests near you — coffee walks, board games, pickup sports, and more.",
    icon: Search,
  },
  {
    step: 2,
    title: "Join or host",
    description:
      "Tap into a nearby plan, or drop your own pin with a time and group size in under two minutes.",
    icon: UserPlus,
  },
  {
    step: 3,
    title: "Meet in person",
    description:
      "Show up, say hello, and turn a simple plan into a real hangout.",
    icon: Handshake,
  },
];

export type DualPath = {
  id: "discover" | "host";
  title: string;
  description: string;
  points: string[];
  accent: "primary" | "coral";
  icon: LucideIcon;
};

export const dualPaths: DualPath[] = [
  {
    id: "discover",
    title: "Discover nearby quests",
    description:
      "Browse the map, filter by mood, and join something happening close by.",
    points: [
      "See who’s going before you commit",
      "Join with one tap",
      "Get alerts for interests you care about",
    ],
    accent: "primary",
    icon: Search,
  },
  {
    id: "host",
    title: "Host your own meetup",
    description:
      "Share a plan you’re already excited about and invite people nearby.",
    points: [
      "Drop a pin and set a time",
      "Choose group size (usually 4–12)",
      "Go live in under two minutes",
    ],
    accent: "coral",
    icon: MapPin,
  },
];

export type QuestCategory = {
  emoji: string;
  title: string;
  description: string;
};

export const questCategories: QuestCategory[] = [
  {
    emoji: "☕",
    title: "Coffee & walks",
    description: "Casual chats and neighborhood strolls",
  },
  {
    emoji: "🏸",
    title: "Sports & fitness",
    description: "Pick-up games, runs, and gym buddies",
  },
  {
    emoji: "🎲",
    title: "Board games",
    description: "Tabletop nights and living-room sessions",
  },
  {
    emoji: "🎸",
    title: "Music & jams",
    description: "Open mics, jam nights, and instrument swaps",
  },
  {
    emoji: "🎬",
    title: "Movies & watch parties",
    description: "Theatre trips and living-room screenings",
  },
  {
    emoji: "📚",
    title: "Study & coworking",
    description: "Focus sessions at cafés or libraries",
  },
  {
    emoji: "🍳",
    title: "Food & cooking",
    description: "Potlucks, tastings, and recipe swaps",
  },
  {
    emoji: "🚴",
    title: "Outdoor adventures",
    description: "Rides, hikes, and sunset viewings",
  },
];

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  href?: string;
  hrefLabel?: string;
};

export const faqItems: FaqItem[] = [
  {
    id: "cost",
    question: "Is MyQuest free to use?",
    answer:
      "Yes. Browsing quests, joining activities, and hosting your own meetups are free during early access. We may introduce optional premium features later, but real-world live local connection will always be at the core.",
  },
  {
    id: "safety",
    question: "How do you keep meetups safe?",
    answer:
      "Quests happen in public places by default, and you can see who's joining before you go. We're building verification, reporting tools, and community guidelines as we grow. Always meet in well-lit, public locations and trust your instincts.",
  },
  {
    id: "host",
    question: "How do I host a quest?",
    answer:
      "Tap Host, drop a pin on the map, set a time and capacity, and publish. People nearby get notified and can join in one tap. Most hosts are live in under two minutes.",
  },
  {
    id: "cities",
    question: "Which cities is MyQuest available in?",
    answer:
      "We're rolling out city by city during early access. Join the waitlist to get notified when we launch in your area and to help us prioritize your city.",
  },
  {
    id: "privacy",
    question: "What data do you collect?",
    answer:
      "We use your location only to show nearby quests, not to track you in the background. Profile details are minimal by design.",
    href: "/privacy",
    hrefLabel: "Read our Privacy Policy",
  },
  {
    id: "age",
    question: "Is there a minimum age?",
    answer:
      "You must be 18 or older to use MyQuest. Some quests may set additional requirements in their description (e.g. 21+ for certain venues).",
  },
  {
    id: "cancel",
    question: "What if I need to cancel?",
    answer:
      "You can leave a quest up to 30 minutes before it starts. Hosts can cancel or reschedule with one tap, and participants get notified immediately.",
  },
  {
    id: "group-size",
    question: "How many people can join a quest?",
    answer:
      "The host decides the group size, usually 4 to 12 people. Smaller groups make it easier to talk and actually meet everyone.",
  },
];

export const trustBullets = [
  "Free during early access",
  "Discover and host — equally easy",
  "Real people, real places",
];

export const navLinks = [
  { label: "Discover & Host", href: "#paths" },
  { label: "How it Works", href: "#howitworks" },
  { label: "Moments", href: "#moments" },
  { label: "FAQ", href: "#faq" },
];
