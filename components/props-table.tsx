"use client";

import { useState } from "react";
import { skills } from "@/data/skills";
import { Act } from "./act";
import { PropArt } from "./prop-art";

export function Props() {
  const [picked, setPicked] = useState(skills[0].name);
  const skill = skills.find((item) => item.name === picked) ?? skills[0];

  return (
    <Act id="props" className="overflow-hidden bg-turmeric" intro="Every skill I carry on stage. Pick one up to see where I’ve used it.">
      <div aria-live="polite" className="mt-9 max-w-[640px] -rotate-1 bg-paper px-6 py-5 sm:min-h-[132px]">
        <h3 className="font-round text-[28px] leading-tight font-extrabold">{skill.name}</h3>
        <p>{skill.note}</p>
      </div>
      <ul className="mt-14 grid grid-cols-3 gap-y-9 sm:grid-cols-5">
        {skills.map((item) => (
          <li key={item.name} className="flex">
            <button type="button" aria-pressed={item.name === picked} onClick={() => setPicked(item.name)} className="group flex w-full flex-col items-center justify-end">
              <span className="block w-[66%] max-w-[104px] origin-bottom transition-transform duration-300 group-hover:-rotate-4 group-aria-pressed:-translate-y-3 group-aria-pressed:rotate-4"><PropArt logo={item.logo} /></span>
              <span className="flex h-11 w-full items-center justify-center bg-paithani px-1 text-center font-round text-[clamp(15px,1.6vw,21px)] leading-none font-bold text-white group-aria-pressed:text-sun">{item.name}</span>
              <span aria-hidden="true" className="zari-h h-6! w-full border-y-4! bg-size-[18px_18px,18px_18px,auto]!" />
            </button>
          </li>
        ))}
      </ul>
    </Act>
  );
}
