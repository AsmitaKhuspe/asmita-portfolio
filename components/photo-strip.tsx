"use client";

import Image from "next/image";
import { useRef } from "react";
import { photos } from "@/data/photos";

const arrow = "grid size-13 place-items-center rounded-full bg-ink text-white hover:bg-kumkum";

export function PhotoStrip() {
  const strip = useRef<HTMLUListElement>(null);
  const move = (direction: number) => strip.current?.scrollBy({ left: direction * strip.current.clientWidth * 0.7, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  return (
    <div className="mt-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h3 className="font-round text-[34px] leading-tight font-extrabold">Photo proof, because I do go outside</h3>
        <div className="flex gap-2.5">
          <button type="button" onClick={() => move(-1)} aria-label="Earlier photos" className={arrow}><svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button type="button" onClick={() => move(1)} aria-label="More photos" className={arrow}><svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg></button>
        </div>
      </div>
      <ul ref={strip} tabIndex={0} aria-label="Event photos" className="photo-strip mt-6 flex gap-4 overflow-x-auto pb-5 sm:gap-5">
        {photos.map((photo) => (
          <li key={photo.src} className="shrink-0" style={{ width: `calc(var(--strip) * ${(photo.width / photo.height).toFixed(3)})` }}>
            <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes={`${Math.round((420 * photo.width) / photo.height)}px`} className="h-(--strip) w-full object-cover" />
            <h4 className="mt-3 font-round text-[21px] leading-tight font-extrabold">{photo.title}</h4>
            <p className="leading-snug">{photo.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
