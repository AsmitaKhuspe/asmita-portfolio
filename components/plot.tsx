import { education, jobs } from "@/data/experience";
import { site } from "@/data/site";
import { Act } from "./act";

const posters = ["bg-paithani text-white", "bg-leaf text-white", "bg-turmeric", "bg-paper"];

export function Plot() {
  const [now, ...before] = jobs;
  return (
    <Act id="plot" className="bg-morning" intro="The day job, from the opening scene in 2023 to what’s on stage right now.">
      <div className="mt-12 grid gap-5 lg:grid-cols-[1.05fr_1.5fr]">
        <article className="flex min-h-[420px] flex-col bg-plum p-8 text-white sm:p-10">
          <p className="self-start bg-sun px-3 pt-1 pb-0.5 font-round text-xl font-extrabold text-plum">Now showing</p>
          <h3 className="mt-auto pt-10 font-display text-[clamp(96px,13vw,190px)] leading-[.8] text-zari">{now.company}</h3>
          <p className="mt-6 font-round text-[30px] leading-tight font-bold">{now.role}</p>
          <p className="font-semibold">{now.dates}</p>
          <p className="mt-3">{now.text}</p>
        </article>
        <ul className="grid gap-5 sm:grid-cols-2">
          {before.map((job, index) => (
            <li key={job.role} className={`flex flex-col p-6 sm:p-7 ${posters[index % posters.length]}`}>
              <p className="font-semibold">{job.dates}</p>
              <h3 className="mt-2 font-display text-[clamp(28px,2.6vw,36px)] leading-[1.05]">{job.role}</h3>
              <p className="mt-1 mb-4 font-round text-xl font-bold">{job.company}</p>
              <p className="mt-auto">{job.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-12 grid items-center gap-8 border-t-4 border-plum pt-8 md:grid-cols-[1fr_auto]">
        <p><span className="block font-display text-[30px] leading-tight">{education.title}</span>{education.place}, {education.year}. Where the script was first written.</p>
        {site.resume ? (
          <a href={site.resume} download className="inline-flex min-h-13 items-center justify-center rounded-full bg-plum px-7 font-bold text-white hover:bg-paithani">Download my resume</a>
        ) : (
          <a href="#backstage" className="inline-flex min-h-13 items-center justify-center rounded-full bg-plum px-7 font-bold text-white hover:bg-paithani">Ask for my resume</a>
        )}
      </div>
    </Act>
  );
}
