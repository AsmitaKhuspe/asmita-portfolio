"use client";

import Image from "next/image";
import { useState } from "react";
import { acts } from "@/data/acts";

export function Stage() {
  const [open, setOpen] = useState(true);
  const [torn, setTorn] = useState(false);

  const enter = () => {
    setTorn(true);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => document.getElementById("origin")?.scrollIntoView(), still ? 0 : 700);
  };

  return (
    <section id="top" aria-labelledby="top-title">
      <div className="stage" data-open={open}>
        <div className="stage-back" aria-hidden="true" />
        <p lang="mr" className="stage-name"><span>अस्मिता</span> <span>खुस्पे</span></p>
        <div className="stage-floor" aria-hidden="true" />
        <Image src="/images/asmita-portrait.webp" alt="Asmita Khuspe smiling in a black Google Developer Groups Pune jacket" width={1013} height={1280} preload sizes="(max-width: 820px) 350px, 520px" className="stage-lead" />

        <div className="absolute z-1 max-[820px]:inset-x-5 max-[820px]:bottom-[166px] min-[821px]:bottom-[5%] min-[821px]:left-[max(11vw,40px)] min-[821px]:w-[min(27vw,370px)]">
          <div className="-rotate-[1.5deg] bg-paper px-6 pt-5 pb-6">
            <h1 id="top-title" className="text-[clamp(32px,3.2vw,46px)] leading-[1.02] text-paithani">Main character energy, 24/7</h1>
            <p className="mt-2.5 text-[17px] leading-normal">I’m <strong>Asmita Khuspe</strong>, consultant at EY, cloud speaker and certified yapper. This is one day of my life, performed as a <span lang="mr">नाटक</span> in 7 acts.</p>
          </div>
        </div>

        <button type="button" onClick={enter} className="absolute z-1 flex rotate-2 text-left text-base leading-snug max-[820px]:bottom-7 max-[820px]:left-6 min-[821px]:right-[max(11vw,40px)] min-[821px]:bottom-[7%]">
          <span className={`block border-r-[3px] border-dashed border-paithani bg-paper px-5 pt-5 pb-4 transition-transform duration-500 ${torn ? "-translate-x-5 translate-y-2.5 -rotate-[9deg]" : ""}`}>
            <b className="block font-display text-[42px] leading-none font-normal text-paithani">11:11</b>show time
          </span>
          <span className="grid grid-cols-[auto_auto] gap-x-6 bg-paper px-5 pt-5 pb-4">
            <span><b className="block font-display text-[42px] leading-none font-normal text-paithani">24</b>your seat</span>
            <span><b className="block font-display text-[42px] leading-none font-normal text-paithani">7</b>acts</span>
            <span className="col-span-2 mt-2 font-extrabold text-leaf">{torn ? "You’re in. Enjoy the show" : "Tear here to enter"}</span>
          </span>
        </button>

        <div className="curtain curtain-left" aria-hidden="true"><span className="zari-v" /></div>
        <div className="curtain curtain-right" aria-hidden="true"><span className="zari-v" /></div>
        <div className="pelmet" aria-hidden="true" />
        <button type="button" onClick={() => setOpen(!open)} className="rope absolute top-0 right-[max(1.6vw,8px)] z-4 flex h-[184px] w-[150px] flex-col items-center text-white max-[820px]:-right-2 max-[820px]:h-[104px]">
          <span aria-hidden="true" className="rope-line" />
          <span className="mt-6 rounded-full bg-plum px-3.5 py-1.5 text-[15px] font-bold whitespace-nowrap">{open ? "Close the curtain" : "Open the curtain"}</span>
        </button>
      </div>

      <ol tabIndex={0} aria-label="The running order" className="flex h-[84px] overflow-x-auto bg-plum text-paper">
        {acts.map((act) => (
          <li key={act.id} className="flex-[1_0_150px] border-l border-[#81355f]">
            <a href={`#${act.id}`} className="block h-full px-4 pt-3.5 text-[15px] leading-tight font-semibold hover:bg-paithani">
              <span className="block font-display text-[23px] leading-none font-normal text-zari">{act.act}</span>
              <span className="mt-1.5 block">{act.fun}</span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
