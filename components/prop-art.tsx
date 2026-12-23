import Image from "next/image";

/** A stage prop: a tool's own logo on a placard, or the CI/CD loop. Every prop stands on a stick. */
export function PropArt({ logo }: { logo?: string }) {
  return (
    <span className="flex flex-col items-center">
      {logo ? (
        <span className="grid aspect-square w-full place-items-center rounded-[22%] border-4 border-plum bg-white p-[15%]">
          <Image src={`/images/tools/${logo}`} alt="" width={96} height={96} unoptimized className="size-full object-contain" />
        </span>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 120 120" className="block aspect-square w-full overflow-visible">
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M60 66v60" stroke="#3a0623" strokeWidth="11" strokeLinecap="butt" />
            <path d="M60 60C46 36 8 32 8 60s38 24 52 0 52-28 52 0-38 24-52 0z" stroke="#3a0623" strokeWidth="25" />
            <path d="M60 60C46 36 8 32 8 60s38 24 52 0 52-28 52 0-38 24-52 0z" stroke="#ff5da2" strokeWidth="14" />
          </g>
        </svg>
      )}
      <span className="h-6 w-2 bg-plum" />
    </span>
  );
}
