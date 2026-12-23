"use client";

import { useEffect, useRef, useState } from "react";
import { acts } from "@/data/acts";
import { useLang } from "./providers";

const minutes = acts.map(({ time }) => {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
});

export function Header() {
  const { plain, toggle } = useLang();
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(-1);
  const button = useRef<HTMLButtonElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const marker = useRef<HTMLSpanElement>(null);

  // The clock runs with the scroll: each act starts at its own time.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const tops = acts.map(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? 0) - line);
      const index = tops.findLastIndex((top) => top <= 0);
      const last = acts.length - 1;
      const part = index < 0 || index === last ? 0 : Math.min(1, -tops[index] / (tops[index + 1] - tops[index]));
      const now = index < 0 ? minutes[0] : Math.round(minutes[index] + part * ((minutes[index + 1] ?? minutes[index]) - minutes[index]));
      if (clock.current) clock.current.textContent = `${Math.floor(now / 60)}:${String(now % 60).padStart(2, "0")}`;
      if (marker.current) marker.current.style.left = `${((Math.max(index, 0) + part + 0.5) / acts.length) * 100}%`;
      setCurrent(index);
    };
    const request = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  const languageSwitch = (
    <button type="button" role="switch" aria-checked={plain} onClick={toggle} className="flex min-h-11 items-center gap-2 text-[15px] font-semibold whitespace-nowrap">
      <span aria-hidden="true" className={`flex h-6 w-11 rounded-full border-2 border-white p-0.5 ${plain ? "bg-white" : ""}`}>
        <span className={`size-4 rounded-full transition-transform ${plain ? "translate-x-5 bg-night" : "bg-sun"}`} />
      </span>
      Plain English
    </button>
  );

  return (
    <header className="sticky top-0 z-50 bg-night text-white">
      <a href="#main" className="absolute top-2 left-2 z-10 -translate-y-40 rounded-full bg-sun px-5 py-3 font-bold text-plum focus:translate-y-0">Skip to content</a>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 px-4 sm:px-6">
        <a href="#top" onClick={() => setOpen(false)} aria-label="अस्मिता, back to the top" className="font-display text-[30px] leading-none text-zari"><span lang="mr">अस्मिता</span></a>
        <p aria-hidden="true" className="mr-auto rounded-lg bg-sun px-2.5 pt-1 font-round text-[22px] leading-[1.25] font-extrabold text-plum tabular-nums"><span ref={clock}>7:00</span></p>
        <nav aria-label="Main" className="relative hidden flex-1 xl:block">
          <ul className="grid h-16 grid-cols-8 items-center text-center">
            {acts.map((act, index) => (
              <li key={act.id}>
                <a href={`#${act.id}`} aria-current={index === current ? "true" : undefined} aria-label={plain ? undefined : `${act.time}, ${act.fun}`}
                  className={`flex min-h-12 items-center justify-center px-1 leading-tight font-semibold text-balance hover:text-sun aria-[current]:text-sun ${plain ? "text-[14px]" : "font-round text-lg"}`}>
                  {plain ? act.plain : act.time}
                </a>
              </li>
            ))}
          </ul>
          <span ref={marker} aria-hidden="true" className="absolute bottom-0 -ml-5 h-1.5 w-10 rounded-t-full bg-sun" />
        </nav>
        <div className="hidden xl:block">{languageSwitch}</div>
        <a href="#backstage" onClick={() => setOpen(false)} className="hidden min-h-11 items-center rounded-full bg-paithani px-5 text-[15px] font-bold whitespace-nowrap hover:bg-white hover:text-plum min-[400px]:flex">Book me</a>
        <button ref={button} type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)} className="min-h-11 rounded-full border-2 border-white px-4 text-[15px] font-semibold xl:hidden">{open ? "Close" : "Menu"}</button>
      </div>
      <nav id="menu" aria-label="Menu" hidden={!open} className="max-h-[calc(100dvh-64px)] overflow-y-auto bg-plum xl:hidden">
        <div className="wrap py-4">
          {acts.map((act) => (
            <a key={act.id} href={`#${act.id}`} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-2">
              <span className="w-16 font-round text-xl font-bold text-zari">{act.time}</span>
              <span className="font-display text-[27px] leading-tight">{act[plain ? "plain" : "fun"]}</span>
            </a>
          ))}
          <div className="mt-3">{languageSwitch}</div>
        </div>
      </nav>
    </header>
  );
}
