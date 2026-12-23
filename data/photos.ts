export type EventPhoto = { src: string; width: number; height: number; alt: string; title: string; note: string };

/** The photo strip under the calendar. Files live in public/images/events. */
export const photos: EventPhoto[] = [
  { src: "/images/events/ccd-pune.webp", width: 1180, height: 800, title: "Cloud Community Day Pune", note: "Speaker, 2026", alt: "Asmita on a wide stage in front of a slide asking what happens when 1,000 teams submit together" },
  { src: "/images/events/aws-community-day-pune.webp", width: 1160, height: 720, title: "AWS Community Day Pune", note: "Speaker, 2025", alt: "Asmita on stage with a microphone, introduced on the big screen behind" },
  { src: "/images/events/api-community-host.webp", width: 590, height: 860, title: "API Community Pune", note: "Host, 2025", alt: "Asmita speaking into a microphone in a pinstripe top" },
  { src: "/images/events/ccd-nagpur.webp", width: 760, height: 600, title: "Cloud Community Day Nagpur, IIM Nagpur", note: "Speaker, 2025", alt: "Asmita in a peach saree speaking to a full lecture hall" },
  { src: "/images/events/devcon-bengaluru.webp", width: 1179, height: 1080, title: "DevCon Bengaluru", note: "Speaker, 2025", alt: "Asmita at a podium beside a slide about AI-powered security" },
  { src: "/images/events/flutterflow-pune.webp", width: 700, height: 880, title: "Build with AI x FlutterFlow, Pune", note: "Host, 2025", alt: "Asmita hosting with a microphone in a cream sweater" },
  { src: "/images/events/cncf-pune.webp", width: 860, height: 520, title: "CNCF Pune meetup, Google office", note: "Speaker on Kubernetes security", alt: "Asmita presenting a slide titled Why security matters" },
  { src: "/images/events/dy-patil-college.webp", width: 660, height: 700, title: "Guest lecture, D.Y. Patil College", note: "LinkedIn, AWS and Google Cloud careers", alt: "Asmita in front of a blackboard that says Guest Lecture" },
  { src: "/images/events/api-community-mentor.webp", width: 900, height: 560, title: "API Community event", note: "Mentor, 2025", alt: "Asmita and a participant leaning over a laptop together" },
  { src: "/images/events/devfest-pune.webp", width: 759, height: 1012, title: "DevFest Pune", note: "Volunteer, 2025", alt: "Asmita in a navy blazer in front of a Google Developer Groups wall" },
  { src: "/images/events/zeal-college.webp", width: 860, height: 600, title: "Guest lecture, Zeal College, Pune", note: "AWS and Google Cloud career guidance, 2025", alt: "Asmita speaking to students in a classroom with yellow panels" },
  { src: "/images/events/build-with-ai-pune.webp", width: 640, height: 830, title: "Build with AI, GDG Pune", note: "2025", alt: "Asmita reading into a microphone in front of a painted wall" },
  { src: "/images/events/aws-summit-mumbai.webp", width: 1050, height: 830, title: "AWS Summit Mumbai", note: "Attended, 2025", alt: "Asmita beside a wall listing the AWS global regions" },
  { src: "/images/events/aws-summit-crowd.webp", width: 720, height: 900, title: "AWS Summit Mumbai, the crowd", note: "Attended, 2025", alt: "Asmita smiling in the busy, blue-lit expo hall" },
];
