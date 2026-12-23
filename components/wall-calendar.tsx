"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { pages, type MonthPage } from "@/data/calendar";

const weekdays = ["रवि", "सोम", "मंगळ", "बुध", "गुरु", "शुक्र", "शनि"];
const marathi = (value: number) => String(value).replace(/\d/g, (digit) => "०१२३४५६७८९"[Number(digit)]);
const tones = { event: "bg-leaf text-white", birthday: "bg-kumkum text-white", number: "bg-turmeric" };

function Dates({ page, open, pick }: { page: MonthPage; open: number; pick: (day: number) => void }) {
  const first = new Date(page.year, page.month - 1, 1).getDay();
  const days = new Date(page.year, page.month, 0).getDate();
  const cell = "grid h-[clamp(46px,6.4vh,56px)] place-content-center text-center text-[26px] leading-none font-extrabold sm:text-[29px]";
  return (
    <div className="grid grid-cols-7 px-2 pt-1.5 pb-3 sm:px-3">
      {weekdays.map((day, index) => <span key={day} lang="mr" aria-hidden="true" className={`border-b-3 border-ink pt-1 text-center text-[17px] font-bold ${index ? "" : "text-kumkum"}`}>{day}</span>)}
      {Array.from({ length: first }, (_, index) => <span key={index} />)}
      {Array.from({ length: days }, (_, index) => {
        const day = index + 1;
        const note = page.dates[day];
        const label = <>{marathi(day)} <small className="block font-sans text-[13px] leading-none font-semibold">{day}</small></>;
        if (!note) return <span key={day} aria-hidden="true" className={`${cell} ${(first + index) % 7 ? "" : "text-kumkum"}`}>{label}</span>;
        return (
          <button key={day} type="button" aria-pressed={open === day} aria-label={`${marathi(day)} ${day} ${page.english}: ${note.title}`} onClick={() => pick(day)}
            className={`${cell} m-0.5 h-[calc(clamp(46px,6.4vh,56px)-4px)] rounded-lg outline-ink aria-pressed:outline-3 aria-pressed:outline-offset-1 ${tones[note.tone ?? "number"]}`}>{label}</button>
        );
      })}
    </div>
  );
}

export function WallCalendar() {
  const [index, setIndex] = useState(0);
  const [tearing, setTearing] = useState(false);
  const page = pages[index];
  const [open, setOpen] = useState(page.type === "month" ? page.open : 0);
  const timer = useRef(0);
  const note = page.type === "month" ? page.dates[open] : null;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const tear = () => {
    if (tearing) return;
    const next = () => {
      const to = (index + 1) % pages.length;
      const target = pages[to];
      setIndex(to);
      setOpen(target.type === "month" ? target.open : 0);
      setTearing(false);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return next();
    setTearing(true);
    timer.current = window.setTimeout(next, 560);
  };

  return (
    <div className="mt-12 grid items-center gap-x-16 gap-y-8 font-round text-ink lg:grid-cols-[1.15fr_1fr]">
      <div className="relative w-full max-w-[620px] pt-6">
        <span aria-hidden="true" className="absolute top-1 left-1/2 z-4 -ml-2 size-4 rounded-full bg-ink" />
        <div aria-hidden="true" className="absolute inset-x-[7px] top-8 -right-[7px] bottom-[60px] left-[7px] bg-[#efe6cd]" />
        <div className={`relative z-2 border-t-20 border-kumkum bg-[#fffdf6] ${tearing ? "tearing" : ""}`}>
          {page.type === "month" ? (
            <>
              <div className="relative h-[230px] overflow-hidden bg-wish sm:h-[270px]">
                {page.photo ? (
                  <Image src={page.photo.src} alt={page.photo.alt} fill sizes="(min-width: 700px) 620px, 92vw" className="object-cover" style={{ objectPosition: page.photo.position }} />
                ) : (
                  <Image src="/images/asmita-portrait.webp" alt="Asmita smiling" width={1013} height={1280} sizes="290px" className="absolute top-5 right-[5%] w-[min(48%,290px)]" />
                )}
                <div aria-hidden="true" className="toran absolute inset-x-0 top-0" />
                <p className="absolute bottom-0 left-0 bg-kumkum px-5 pt-3 pb-1.5 text-white"><strong lang="mr" className="block text-[clamp(40px,4.6vw,60px)] leading-[.95] font-extrabold">{page.marathi}</strong><span className="text-lg font-bold">{page.english}</span></p>
              </div>
              <Dates page={page} open={open} pick={setOpen} />
            </>
          ) : (
            <div className="p-4 sm:p-6">
              <p className="flex flex-wrap items-baseline gap-x-4 text-kumkum"><strong className="text-[clamp(52px,7vw,84px)] leading-none font-extrabold">{page.marathi}</strong><span className="text-xl font-bold text-ink">{page.english}</span></p>
              <ul className="mt-2 grid grid-cols-2 gap-3 sm:gap-4">
                {page.photos.map((photo) => (
                  <li key={photo.src}>
                    <span className="relative block aspect-[4/3] overflow-hidden"><Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 700px) 280px, 44vw" className="object-cover" style={{ objectPosition: photo.position }} /></span>
                    <span className="mt-1.5 block leading-tight font-bold">{photo.caption}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <button type="button" onClick={tear} className="relative z-3 mt-4 min-h-12 rounded-full bg-ink px-6 text-lg font-bold text-white hover:bg-kumkum"><span lang="mr">पान फाडा</span>, tear the page</button>
      </div>
      <div aria-live="polite" className="-order-1 lg:order-none">
        {note ? (
          <div className="border-t-4 border-ink pt-5">
            <p className="text-[clamp(90px,11vw,168px)] leading-[.8] font-extrabold text-kumkum"><span lang="mr" aria-hidden="true">{marathi(open)}</span><span className="sr-only">{open} {page.english}</span></p>
            <h3 className="mt-3 text-[clamp(30px,3vw,42px)] leading-[1.05] font-extrabold">{note.title}</h3>
            <p className="mt-2 text-[21px] leading-snug font-medium">{note.text}</p>
          </div>
        ) : (
          <div className="border-t-4 border-ink pt-5">
            <h3 className="text-[clamp(34px,4vw,54px)] leading-[1.02] font-extrabold text-kumkum">One year, so many mics.</h3>
            <p className="mt-3 text-[21px] leading-snug font-medium">Conferences, community days, colleges and one very serious judging table. The whole list is below.</p>
          </div>
        )}
      </div>
    </div>
  );
}
