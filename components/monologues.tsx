"use client";

import { useState } from "react";
import { kinds, talks, type Kind } from "@/data/talks";
import { Act } from "./act";
import { PhotoStrip } from "./photo-strip";
import { useLang } from "./providers";
import { WallCalendar } from "./wall-calendar";

const used = (Object.keys(kinds) as Kind[]).filter((kind) => talks.some((talk) => talk.kind === kind));

export function Monologues() {
  const { plain } = useLang();
  const [kind, setKind] = useState<Kind | "all">("all");
  const mode = plain ? "plain" : "fun";
  const shown = talks.filter((talk) => kind === "all" || talk.kind === kind);

  return (
    <Act id="yap" className="overflow-x-clip bg-mint text-ink" headingClassName="text-kumkum" intro="Meetup o’clock. Talks, hosting, judging and community things, pinned to the wall calendar every Marathi home has. Tap a coloured date, or tear the page to go back in time.">
      <WallCalendar />
      <PhotoStrip />
      <h3 className="mt-20 font-round text-[34px] leading-tight font-extrabold">Every time someone handed me a mic</h3>
      <div role="group" aria-label="Filter the list" className="mt-4 flex flex-wrap gap-2.5">
        {(["all", ...used] as const).map((item) => (
          <button key={item} type="button" aria-pressed={kind === item} onClick={() => setKind(item)} className="min-h-11 rounded-full border-3 border-ink px-4 font-bold hover:bg-white aria-pressed:bg-ink aria-pressed:text-white">
            {item === "all" ? "All of it" : kinds[item][mode]}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{shown.length} shown</p>
      <ul className="mt-6 border-t-3 border-ink">
        {shown.map((talk) => (
          <li key={talk.title} className="grid gap-x-8 gap-y-1 border-b-3 border-ink py-4.5 md:grid-cols-[4.5rem_1.7fr_1fr]">
            <span className="font-round text-2xl leading-tight font-extrabold text-[#a80f16]">{talk.year}</span>
            <div>
              <h4 className="text-[21px] leading-snug font-bold">{talk.title}</h4>
              {talk.about && <p className="mt-1.5">{talk.about}</p>}
              {talk.link && <a href={talk.link} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 font-bold underline decoration-2 underline-offset-4">See the event<span className="sr-only">: {talk.title}</span></a>}
            </div>
            <p>{talk.event}</p>
          </li>
        ))}
      </ul>
    </Act>
  );
}
