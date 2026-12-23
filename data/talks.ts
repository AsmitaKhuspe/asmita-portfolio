export const kinds = {
  talk: { fun: "Mic check", plain: "Talks" },
  workshop: { fun: "Hands-on era", plain: "Workshops" },
  judge: { fun: "Judge mode, but nice", plain: "Judging and mentoring" },
  host: { fun: "Host duty", plain: "Hosting" },
  people: { fun: "My people", plain: "Communities" },
} as const;

export type Kind = keyof typeof kinds;

export type Talk = {
  title: string;
  event: string;
  year?: string;
  kind: Kind;
  /** What it was about, in a line or two. Shown when present. */
  about?: string;
  /** Slides, recording or event page. Shown when present. */
  link?: string;
};

/** Newest first. A filter only appears once something here uses it. */
export const talks: Talk[] = [
  { title: "On stage at Cloud Community Day Pune", event: "Speaker, 6 December", year: "2026", kind: "talk" },
  { title: "Mentor at Build & Grow AI Hackathon 2.0", event: "GDG Cloud Mumbai and GDG Cloud Pune", year: "2026", kind: "judge", link: "https://buildandgrow.gdgcloudmumbai.com" },
  { title: "If Logs Could Talk: Using Generative AI to Summarize and Investigate Cloud Events", event: "AWS Community Day Pune, AWS UG Pune", year: "2025", kind: "talk" },
  { title: "AWS Security: What Has Changed, What Hasn’t, and What Comes Next", event: "AWS Community Day Vadodara, AWS UG Vadodara", year: "2025", kind: "talk" },
  { title: "How Agentic AI Becomes Your Smartest Cloud Teammate", event: "Google Cloud Community Day Nagpur", year: "2025", kind: "talk" },
  { title: "Kubernetes Security 101: Best Practices Every Cloud Engineer Should Know", event: "CNCG Pune, at the Google office", year: "2025", kind: "talk" },
  { title: "AI-Driven DevSecOps: Automating Security in Cloud-Native", event: "DevCon Bengaluru, AI Developers Conference India", year: "2025", kind: "talk" },
  { title: "Guest lecture: AWS and Google Cloud engineering career guidance", event: "Zeal College, Pune", year: "2025", kind: "talk" },
  { title: "Guest lecture: LinkedIn optimization, and starting a career on AWS and Google Cloud", event: "D.Y. Patil College, Pune", year: "2025", kind: "talk" },
  { title: "Hackathon speaker and judge", event: "Sanjay Ghodawat University", year: "2025", kind: "judge" },
  { title: "Mentor at the API Community event", event: "API Community Pune", year: "2025", kind: "judge" },
  { title: "Host for API Community Pune", event: "API Community Pune", year: "2025", kind: "host" },
  { title: "Model Context Protocol session", event: "API Community Meetup", year: "2025", kind: "host" },
  { title: "API Conference India", event: "Host", year: "2025", kind: "host" },
  { title: "Build with AI x FlutterFlow", event: "Host, Pune meetup", year: "2025", kind: "host" },
  { title: "Build with AI", event: "GDG Pune", year: "2025", kind: "people" },
  { title: "DevFest Pune", event: "Volunteer", year: "2025", kind: "people" },
  { title: "AWS Summit Mumbai", event: "Out and about with the AWS crowd", year: "2025", kind: "people" },
  { title: "AWS Meetup", event: "Amazon, Pune", kind: "people" },
  { title: "Google Community Mixer", event: "Hanging out with community folks", kind: "people" },
];
