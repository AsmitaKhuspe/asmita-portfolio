"use client";

import { useState } from "react";
import Image from "next/image";
import { cast, monologues } from "@/data/story";
import { Act } from "./act";

export function Origin() {
  const [level, setLevel] = useState(3);
  const current = monologues[level - 1];

  return (
    <Act id="origin" className="overflow-hidden bg-dawn" intro={<>In Marathi, <span lang="mr">अस्मिता</span> means identity. So a story about who I am was always going to have my name on it.</>}>
      <div className="mt-10 grid items-end gap-x-16 gap-y-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <label htmlFor="talk-length" className="flex flex-wrap items-baseline justify-between gap-x-6 font-round text-2xl font-bold">How long should she talk? <span aria-hidden="true" className="text-xl">{current.name}</span></label>
          <input id="talk-length" type="range" min={1} max={5} step={1} value={level} aria-valuetext={current.name} onChange={(event) => setLevel(Number(event.target.value))} className="slider mt-1" />
          <p aria-live="polite" className="mt-6 text-[clamp(20px,1.9vw,25px)] leading-[1.45] lg:min-h-[17.5em]">{current.text}</p>
        </div>
        <Image src="/images/asmita-mic.webp" alt="Asmita speaking into a microphone, slide clicker in hand" width={857} height={1000} sizes="(min-width: 1024px) 520px, 88vw" className="-mb-px w-full max-w-[520px] justify-self-center" />
      </div>
      <div className="-mx-[clamp(20px,5vw,64px)] bg-plum px-[clamp(20px,5vw,64px)] pt-10 pb-12 text-paper lg:rounded-2xl">
        <h3 className="font-display text-[clamp(32px,3.6vw,48px)] leading-tight text-zari">The cast, all played by Asmita</h3>
        <dl className="mt-5 grid gap-x-14 md:grid-cols-2">
          {cast.map((part) => (
            <div key={part.role} className="border-t border-[#81355f] py-4 md:last:col-span-2">
              <dt className="font-round text-[22px] leading-tight font-bold">{part.role}</dt>
              <dd>{part.line}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Act>
  );
}
