import { site } from "./site";

/** Every trade slug, as a tuple so it can feed z.enum(). */
export const tradeSlugs = ["roofing", "hvac", "plumbing"] as const;
export type TradeSlug = (typeof tradeSlugs)[number];

/**
 * Copy for the trade landing pages (/roofing/, /hvac/, /plumbing/).
 *
 * Every page sells the same first workflow (lead intake to a booked visit) and
 * follows the same rules as the roofing playbook: people make every judgment
 * call, and no claims about results we haven't measured yet.
 */
export interface Trade {
  /** URL path segment, also the Contact form's `source`. */
  slug: TradeSlug;
  /** Short name for links, e.g. "HVAC". */
  label: string;
  /** Plural noun for the audience, e.g. "roofing contractors". */
  audience: string;
  /** Page <title> (without the site name). */
  title: string;
  description: string;
  /** One or two sentences for the card on the home page. */
  summary: string;
  /** Hero headline, split around the highlighted word. */
  headline: [before: string, highlight: string, after: string];
  intro: string;
  /** Label for the demo button; the demo itself is a roofing example. */
  demoLabel: string;
  questionsTitle: string;
  questions: string[];
  stays: string[];
  pilot: string[];
  /** "this season", "before summer", etc. */
  pilotTiming: string;
}

const pilot = [
  "Your website form, inbox, and missed calls feed one list",
  "An instant reply you've approved, day or night",
  "A short summary and suggested priority for your office",
  "Reminders until every inquiry has a next step",
  "Response times measured before and after, in a monthly report",
];

export const trades = {
  roofing: {
    slug: "roofing",
    label: "Roofing",
    audience: "roofing contractors",
    title: "Roofing lead follow-up automation in Dallas",
    description: `Every roofing lead gets an instant reply and follow-up until it's booked, even after hours. Built around your existing tools in ${site.serviceArea}.`,
    summary:
      "Reply to every leak, storm, and replacement lead in seconds, even when hail season has the phones ringing nonstop.",
    headline: ["Every roofing lead gets a reply in ", "seconds", ", not tomorrow morning."],
    intro:
      "Homeowners with a leak call the next roofer on the list. We connect your website, inbox, and phone so every inquiry gets an instant reply, your office gets a clear summary, and nothing sits without a next step.",
    demoLabel: "Try the 60-second demo",
    questionsTitle: "Questions most roofing offices can't answer off the top of their head.",
    questions: [
      "How many web forms and missed calls came in after 5pm last week, and when did each get a call back?",
      "When a homeowner doesn't answer the first call, who follows up, and how do they know to?",
      "During hail season, does anything fall through the cracks when the phones don't stop?",
    ],
    stays: [
      "Deciding what's urgent, and who goes out",
      "Anything about roof condition, safety, or price",
      "Insurance and claim conversations",
      "Every message that isn't a pre-approved reply",
    ],
    pilot,
    pilotTiming: "this season",
  },
  hvac: {
    slug: "hvac",
    label: "HVAC",
    audience: "HVAC contractors",
    title: "HVAC lead follow-up automation in Dallas",
    description: `Every HVAC lead gets an instant reply and follow-up until it's booked, even after hours. Built around your existing tools in ${site.serviceArea}.`,
    summary:
      "Reply to no-cool and no-heat requests in seconds, day or night, with reminders until every one has a next step.",
    headline: ["When the AC quits at 9pm, your reply goes out in ", "seconds", "."],
    intro:
      "A homeowner with no cooling calls every HVAC company until someone answers. We connect your website, inbox, and phone so every inquiry gets an instant reply, your dispatcher gets a clear summary, and nothing sits without a next step.",
    demoLabel: "See the demo (roofing example)",
    questionsTitle: "Questions most HVAC offices can't answer off the top of their head.",
    questions: [
      "How many no-heat or no-cool calls came in after hours last week, and how long did each wait for a call back?",
      "During the first heat wave of summer, which web requests never got a reply?",
      "When a quote for a new system goes out, who follows up, and when?",
    ],
    stays: [
      "Deciding what's an emergency, and who gets dispatched",
      "Anything about diagnosis, safety, gas, or price",
      "Replacement recommendations and financing conversations",
      "Every message that isn't a pre-approved reply",
    ],
    pilot,
    pilotTiming: "before the next peak season",
  },
  plumbing: {
    slug: "plumbing",
    label: "Plumbing",
    audience: "plumbing contractors",
    title: "Plumbing lead follow-up automation in Dallas",
    description: `Every plumbing lead gets an instant reply and follow-up until it's booked, even after hours. Built around your existing tools in ${site.serviceArea}.`,
    summary:
      "Reply to after-hours emergencies and missed calls in seconds, and keep every request on one list until it has a next step.",
    headline: ["Burst pipe at midnight? Your reply goes out in ", "seconds", "."],
    intro:
      "Someone with water on the floor books whoever responds first. We connect your website, inbox, and phone so every inquiry gets an instant reply, your office gets a clear summary, and nothing sits without a next step.",
    demoLabel: "See the demo (roofing example)",
    questionsTitle: "Questions most plumbing offices can't answer off the top of their head.",
    questions: [
      "How many emergency calls went to voicemail after hours last week, and how many of those called back?",
      "When a web request asks for a water heater quote, how long does it sit before someone replies?",
      "After an estimate goes out, who follows up, and how do they know it's time?",
    ],
    stays: [
      "Deciding what's an emergency, and who goes out",
      "Anything about diagnosis, water damage, or price",
      "Shut-off advice and safety instructions",
      "Every message that isn't a pre-approved reply",
    ],
    pilot,
    pilotTiming: "this quarter",
  },
} satisfies Record<TradeSlug, Trade>;

export const tradeList: Trade[] = Object.values(trades);
