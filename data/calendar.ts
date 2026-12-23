export type DateNote = { title: string; text: string; tone?: "event" | "birthday" };

export type MonthPage = {
  type: "month";
  year: number;
  /** 1 for January */
  month: number;
  marathi: string;
  english: string;
  photo?: { src: string; alt: string; position: string };
  open: number;
  dates: Record<number, DateNote>;
};

export type YearPage = {
  type: "year";
  marathi: string;
  english: string;
  photos: { src: string; alt: string; caption: string; position: string }[];
};

/** Newest page first. "Tear the page" goes to the next one. */
export const pages: (MonthPage | YearPage)[] = [
  {
    type: "month", year: 2026, month: 12, marathi: "डिसेंबर", english: "December 2026", open: 6,
    photo: { src: "/images/ccd-pune-stage.jpg", alt: "Asmita on stage in front of a large slide at Cloud Community Day Pune", position: "50% 62%" },
    dates: {
      1: { title: "New job, who dis", text: "Joined EY as a consultant." },
      6: { title: "Cloud Community Day Pune", text: "Big stage, big slide, bigger yap. I was a speaker.", tone: "event" },
      7: { title: "My number", text: "Born on the 16th. 1 + 6 = 7. The maths is mathing." },
      11: { title: "11:11, make a wish", text: "Screenshot or it didn’t happen." },
      16: { title: "वाढदिवस! It’s my birthday", text: "Cake is mandatory. Coffee is mandatory now too.", tone: "birthday" },
      24: { title: "Lucky 24", text: "If my seat, room or token is 24, the day is already sorted." },
    },
  },
  {
    type: "month", year: 2026, month: 1, marathi: "जानेवारी", english: "January 2026", open: 24,
    dates: {
      7: { title: "My number", text: "It follows me around every single month." },
      11: { title: "11:11, make a wish", text: "New year, same wish hour." },
      24: { title: "Mentor mode, on my lucky 24", text: "Build & Grow AI Hackathon 2.0 weekend by GDG Cloud Mumbai and Pune. I was one of the mentors.", tone: "event" },
    },
  },
  {
    type: "year", marathi: "२०२५", english: "2025, a very full year",
    photos: [
      { src: "/images/aws-vadodara.jpg", alt: "Asmita speaking into a microphone at AWS Community Day Vadodara", caption: "AWS security in Vadodara", position: "42% 40%" },
      { src: "/images/ccd-nagpur.jpg", alt: "Asmita in a peach saree speaking at Cloud Community Day Nagpur", caption: "Agentic AI, in a saree, in Nagpur", position: "52% 75%" },
      { src: "/images/sgu-hackathon.jpg", alt: "Asmita at a desk talking with hackathon participants", caption: "Judging at Sanjay Ghodawat University", position: "50% 45%" },
      { src: "/images/events/api-community-host.webp", alt: "Asmita speaking into a microphone at API Community Pune", caption: "Hosting API Community Pune", position: "50% 12%" },
    ],
  },
];
