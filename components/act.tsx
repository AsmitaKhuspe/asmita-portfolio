"use client";

import { acts, type ActId } from "@/data/acts";
import { useLang } from "./providers";

/** One act: a full-width band with its time, name and heading. */
export function Act({ id, className, headingClassName = "", intro, children }: { id: ActId; className: string; headingClassName?: string; intro?: React.ReactNode; children: React.ReactNode }) {
  const { plain } = useLang();
  const act = acts.find((item) => item.id === id)!;
  return (
    <section id={id} data-act aria-labelledby={`${id}-title`} className={`relative ${className}`}>
      <div className="wrap py-20 lg:py-28">
        <p className="font-round text-2xl leading-none font-extrabold">{act.time}, {act.act}</p>
        <h2 id={`${id}-title`} className={`mt-3 text-[clamp(38px,12.4vw,54px)] sm:text-[clamp(54px,7.4vw,104px)] leading-[.94] ${headingClassName}`}>{plain ? act.plain : act.fun}</h2>
        {intro && <p className="mt-5 max-w-[34em] text-[20px]">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
