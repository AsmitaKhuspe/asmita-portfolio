"use client";

import { useRef, useState } from "react";
import { reasons } from "@/data/contact";
import { socials } from "@/data/site";
import { Act } from "./act";

const field = "mt-1.5 block w-full rounded-xl border-3 border-plum bg-white px-4 py-3";

export function Backstage() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const done = useRef<HTMLDivElement>(null);

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))),
      });
      if (!response.ok) {
        const answer = await response.json().catch(() => null);
        throw new Error(answer?.error ?? "That didn’t go through. Try again, or message me on LinkedIn.");
      }
      setState("sent");
      requestAnimationFrame(() => done.current?.focus());
    } catch (problem) {
      setState("idle");
      setError(problem instanceof TypeError ? "You seem to be offline. Try again in a bit?" : (problem as Error).message);
    }
  }

  return (
    <Act id="backstage" className="overflow-hidden bg-midnight text-white" headingClassName="text-sun" intro="24:00, my lucky number, and my inbox is still open. Need a speaker, a judge, a mentor, a new teammate, or just a good food spot? Tell me.">
      <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-[1.15fr_1fr]">
        {state === "sent" ? (
          <div ref={done} tabIndex={-1} className="self-start bg-paper px-8 py-10 text-plum outline-none">
            <h3 className="font-display text-[44px] leading-none text-paithani">Got it!</h3>
            <p className="mt-4 text-xl">Your message is in my inbox. I’ll reply by email, and yes, it will probably be longer than you expected.</p>
          </div>
        ) : (
          <form onSubmit={send} className="self-start bg-paper p-6 text-plum sm:p-9">
            <fieldset>
              <legend className="font-round text-2xl font-extrabold">What’s the scene?</legend>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {reasons.map((reason, index) => (
                  <label key={reason.id} className="flex min-h-11 cursor-pointer items-center rounded-full border-3 border-plum px-4 font-semibold has-checked:bg-plum has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-paithani">
                    <input type="radio" name="reason" value={reason.id} defaultChecked={index === 0} className="sr-only" />{reason.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="font-semibold">Your name<input name="name" required maxLength={100} autoComplete="name" className={field} /></label>
              <label className="font-semibold">Your email<input name="email" type="email" required maxLength={200} autoComplete="email" className={field} /></label>
            </div>
            <label className="mt-5 block font-semibold">Your message<textarea name="message" required maxLength={4000} rows={5} className={field} /></label>
            <label aria-hidden="true" className="absolute -left-[9999px]">Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
            <p role="alert" className={error ? "mt-4 font-semibold text-kumkum" : ""}>{error}</p>
            <button type="submit" disabled={state === "sending"} className="mt-5 min-h-14 w-full rounded-full bg-paithani px-9 text-lg font-bold text-white hover:bg-plum disabled:opacity-70 sm:w-auto">{state === "sending" ? "Sending…" : "Send it backstage"}</button>
          </form>
        )}
        <ul className="self-start border-t-2 border-white/40">
          {socials.map((social) => (
            <li key={social.name} className="border-b-2 border-white/40">
              <a href={social.href} target="_blank" rel="me noopener noreferrer" className="flex flex-wrap items-baseline justify-between gap-x-4 py-4 hover:text-sun">
                <span className="font-display text-[clamp(32px,3.4vw,44px)] leading-none">{social.name}</span><span>{social.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Act>
  );
}
