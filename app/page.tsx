import { Advice } from "@/components/advice";
import { Backstage } from "@/components/backstage";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Interval } from "@/components/interval";
import { Monologues } from "@/components/monologues";
import { Origin } from "@/components/origin";
import { Ovation } from "@/components/ovation";
import { Plot } from "@/components/plot";
import { Props } from "@/components/props-table";
import { Stage } from "@/components/stage";
import { UnsolvedCase } from "@/components/unsolved-case";
import { skills } from "@/data/skills";
import { site, socials } from "@/data/site";

const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: site.name,
    alternateName: "अस्मिता खुस्पे",
    url: site.url,
    image: `${site.url}/images/asmita-portrait.webp`,
    description: site.description,
    jobTitle: "Consultant",
    worksFor: { "@type": "Organization", name: "EY" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "D.Y. Patil ACS College, Pune" },
    knowsAbout: skills.map((skill) => skill.name),
    sameAs: socials.map((social) => social.href),
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <Header />
      <main id="main">
        <Stage />
        <Origin />
        <Plot />
        <Props />
        <Interval />
        <Ovation />
        <Monologues />
        <UnsolvedCase />
        <Backstage />
        <Advice />
      </main>
      <Footer />
    </>
  );
}
