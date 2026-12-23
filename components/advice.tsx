"use client";

import { useState } from "react";
import { advice } from "@/data/advice";
import { site } from "@/data/site";

export function Advice() {
  const [index, setIndex] = useState(0);
  const { lines, more } = advice[index];

  return (
    <section aria-label="Life advice" className="bg-turmeric">
      <figure className="wrap py-20 lg:py-28">
        <blockquote aria-live="polite">
          <p className="font-display text-[clamp(42px,7.4vw,106px)] leading-[1.02] text-balance text-paithani">{lines.map((line) => <span key={line} className="block">{line} </span>)}</p>
          <p className="mt-6 max-w-[30em] font-round text-[clamp(23px,2.6vw,36px)] leading-tight font-bold">{more}</p>
        </blockquote>
        <figcaption className="mt-8 text-lg">Written by <strong>{site.name}</strong></figcaption>
        {advice.length > 1 && (
          <button type="button" onClick={() => setIndex((index + 1) % advice.length)} className="mt-6 min-h-13 rounded-full bg-plum px-7 font-bold text-white hover:bg-paithani">One more, please</button>
        )}
      </figure>
    </section>
  );
}
