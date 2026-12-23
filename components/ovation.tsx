"use client";

import * as m from "motion/react-m";
import { wins } from "@/data/wins";
import { Act } from "./act";

const colours = ["bg-leaf text-white", "bg-paithani text-white", "bg-plum text-white", "bg-paper", "bg-marigold"];
const rows = [wins.slice(0, 4), wins.slice(4)];

export function Ovation() {
  return (
    <Act id="ovation" className="overflow-x-clip bg-lime" headingClassName="text-leaf" intro="16:12, for the 16th of December, the day I was born. The certificates came later, but they get the applause.">
      {rows.map((row, line) => (
        <div key={line} className={line ? "mt-5 lg:mt-14" : "mt-12"}>
          <div aria-hidden="true" className={`toran ${line ? "max-lg:hidden" : ""}`} />
          <ul className={`grid gap-5 sm:grid-cols-2 ${line ? "lg:grid-cols-3" : "max-lg:pt-4 lg:grid-cols-4"}`}>
            {row.map((win, index) => (
              <m.li key={win.title} initial={{ rotate: index % 2 ? 7 : -7 }} whileInView={{ rotate: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ type: "spring", stiffness: 60, damping: 5 }} className="origin-top lg:-mt-2">
                <span aria-hidden="true" className={`mx-auto hidden w-1 bg-plum lg:block ${["h-12", "h-24", "h-16", "h-28"][(index + line) % 4]}`} />
                <div className={`flex min-h-[210px] flex-col p-6 ${colours[(index + line * 4) % colours.length]}`}>
                  <p className="font-round text-lg font-bold">{win.kind}</p>
                  <h3 className="mt-2 mb-5 font-display text-[clamp(25px,2.1vw,30px)] leading-[1.1]">{win.title}</h3>
                  <p className="mt-auto leading-snug">{win.by}</p>
                </div>
              </m.li>
            ))}
          </ul>
        </div>
      ))}
    </Act>
  );
}
