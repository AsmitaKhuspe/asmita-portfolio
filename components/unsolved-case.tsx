"use client";

import Image from "next/image";
import { useState } from "react";
import { Act } from "./act";

function Redacted({ children }: { children: string }) {
  const [shown, setShown] = useState(false);
  return (
    <button type="button" aria-expanded={shown} aria-label={shown ? undefined : "Redacted, press to reveal"} onClick={() => setShown(!shown)}
      className={`relative mx-0.5 px-2 leading-tight font-bold ${shown ? "bg-sun" : "bg-[#170726] hover:bg-paithani"}`}>
      {shown ? children : <span className="inline-block h-[1em] align-middle" style={{ width: `min(${(children.length * 0.54).toFixed(1)}em, 58vw)` }} />}
    </button>
  );
}

export function UnsolvedCase() {
  return (
    <Act id="case" className="bg-dusk text-white" headingClassName="text-sun" intro="Murder mystery hour. Somebody is building Asmita’s first big project, and nobody has seen it yet. Tap the black bars to investigate.">
      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.35fr_1fr]">
        <div className="-rotate-1 bg-paper px-6 py-8 text-[clamp(20px,2vw,25px)] leading-[1.75] text-plum sm:px-11 sm:py-11">
          <p>The suspect was last seen with a laptop and <Redacted>far too much coffee</Redacted>. Witnesses heard her say the word <Redacted>Kubernetes</Redacted> several times in one evening.</p>
          <p className="mt-5">When questioned, she talked for an hour and revealed only that it will be <Redacted>built from scratch, end to end</Redacted>. Status of the case: <Redacted>still studying the script</Redacted>.</p>
        </div>
        <div>
          <figure className="mb-8 rotate-2 bg-paper p-3 pb-4 text-plum">
            <Image src="/images/events/ccd-pune-lights.webp" alt="Asmita on stage seen from behind, one arm out towards bright stage lights" width={1000} height={840} sizes="(min-width: 1024px) 460px, 88vw" className="w-full" />
            <figcaption className="mt-3 px-1 font-semibold">Exhibit A. The suspect, refusing to face the camera.</figcaption>
          </figure>
          <h3 className="font-display text-[38px] leading-tight text-sun">Case open</h3>
          <p className="mt-2">The project gets its own premiere right here when it’s ready. Until then, the rest of my code lives on GitHub.</p>
          <a href="https://github.com/AsmitaKhuspe" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-13 items-center rounded-full bg-sun px-7 font-bold text-plum hover:bg-white">Search the GitHub evidence</a>
        </div>
      </div>
    </Act>
  );
}
