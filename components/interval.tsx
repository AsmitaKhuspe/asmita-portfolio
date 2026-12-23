"use client";

import { useEffect, useRef, useState } from "react";
import { acts } from "@/data/acts";
import { wishes } from "@/data/wishes";
import { useLang } from "./providers";

/** Minutes until the next 11:11 in India, morning or night. */
function untilWish() {
  const [hour, minute] = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }).format(new Date()).split(":").map(Number);
  return (671 - ((hour * 60 + minute) % 720) + 720) % 720;
}

const bits = Array.from({ length: 24 }, (_, index) => ({ text: ["11:11", "24", "7"][index % 3], left: (index * 37) % 96, delay: ((index * 7) % 10) / 14 }));

export function Interval() {
  const { plain } = useLang();
  const act = acts[3];
  const [picked, setPicked] = useState(0);
  const [holding, setHolding] = useState(false);
  const [granted, setGranted] = useState(0);
  const [left, setLeft] = useState<number | null>(null);
  const timer = useRef(0);
  const round = useRef(0);
  const result = useRef<HTMLDivElement>(null);
  const wish = wishes[picked];

  useEffect(() => {
    const tick = () => setLeft(untilWish());
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => { window.clearInterval(id); window.clearTimeout(timer.current); };
  }, []);

  // One press starts it and it finishes by itself, so a tap, a long hold and the keyboard all work.
  const manifest = () => {
    if (holding) return;
    setGranted(0);
    setHolding(true);
    timer.current = window.setTimeout(() => {
      setHolding(false);
      setGranted((round.current += 1));
      requestAnimationFrame(() => result.current?.scrollIntoView({ block: "nearest" }));
    }, 1111);
  };

  return (
    <section id="wish" data-act aria-labelledby="wish-title" className="relative overflow-hidden bg-wish text-[#2a0a3a]">
      <div aria-hidden="true" className="flex justify-center pt-10 font-display text-[min(41vw,520px)] leading-[.8] text-sun select-none">11<span className="colon -translate-y-[6%]">:</span>11</div>
      <div className="wrap relative grid gap-x-16 gap-y-8 pt-10 pb-20 lg:grid-cols-2 lg:pb-24">
        <div>
          <p className="font-round text-2xl leading-none font-extrabold">{act.time}, <span lang="mr">{act.act}</span></p>
          <h2 id="wish-title" className="mt-3 text-[clamp(50px,7vw,96px)] leading-[.94]">{plain ? act.plain : act.fun}</h2>
          <p className="mt-5 max-w-[30em] text-[20px]">I stop everything at 11:11, so the show does too. Pick a wish, press the button, and mean it.</p>
          <p className="mt-3 min-h-[1.6em] font-bold">{left === null ? "" : left === 0 ? "It’s 11:11 in India right now. Go go go." : `The next real 11:11 in India is in ${left >= 60 ? `${Math.floor(left / 60)} h ` : ""}${left % 60} min.`}</p>
        </div>
        <div>
          <fieldset>
            <legend className="font-round text-2xl font-bold">I wish for</legend>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {wishes.map((item, index) => (
                <label key={item.wish} className="flex min-h-12 cursor-pointer items-center rounded-full border-3 border-[#2a0a3a] px-5 font-bold has-checked:bg-[#2a0a3a] has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3">
                  <input type="radio" name="wish" className="sr-only" checked={picked === index} onChange={() => { setPicked(index); setGranted(0); }} />{item.wish}
                </label>
              ))}
            </div>
          </fieldset>
          <button type="button" onPointerDown={manifest} onClick={manifest}
            className={`relative mt-6 h-18 w-full touch-manipulation overflow-hidden rounded-full bg-[#2a0a3a] font-round text-2xl font-extrabold text-white select-none ${holding ? "holding" : ""}`}>
            <span aria-hidden="true" className="wish-fill absolute inset-0 bg-kumkum" />
            <span className="relative">{holding ? "Manifesting…" : "Press to manifest"}</span>
          </button>
          <div ref={result} aria-live="polite" className="mt-5 min-h-[132px] scroll-mb-6 text-[20px]">
            {granted > 0 && <p className="rounded-3xl bg-sun px-6 py-5 text-[22px] leading-snug font-semibold">{wish.granted} <a href={wish.href} className="inline-block py-1 font-extrabold underline decoration-3 underline-offset-4">{wish.cta}</a></p>}
          </div>
        </div>
      </div>
      {granted > 0 && (
        <div key={granted} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden">
          {bits.map((bit, index) => <span key={index} className="floaty absolute -bottom-12 font-display text-[40px] text-sun [-webkit-text-stroke:7px_#2a0a3a] [paint-order:stroke_fill]" style={{ left: `${bit.left}%`, animationDelay: `${bit.delay}s` }}>{bit.text}</span>)}
        </div>
      )}
    </section>
  );
}
