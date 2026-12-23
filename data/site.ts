// On Vercel the address is known by itself. Set NEXT_PUBLIC_SITE_URL only for a custom domain.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Asmita Khuspe",
  role: "Consultant at EY",
  url: process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000"),
  title: "Asmita Khuspe | Cloud consultant, Kubernetes and AI speaker",
  description:
    "Asmita Khuspe is a consultant at EY, AWS and Google Cloud certified, and a speaker on Kubernetes, cloud security and AI at tech communities across India.",
  /** Put the PDF in /public and set this to "/asmita-khuspe-resume.pdf". Null shows an "ask me" button. */
  resume: null as string | null,
};

export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/asmita-khuspe", note: "the professional yap" },
  { name: "Instagram", href: "https://www.instagram.com/asmitaoncloud9", note: "asmitaoncloud9, obviously" },
  { name: "Medium", href: "https://medium.com/@asmitakhuspe1612", note: "the yap, but typed" },
  { name: "GitHub", href: "https://github.com/AsmitaKhuspe", note: "where the code naps" },
];
