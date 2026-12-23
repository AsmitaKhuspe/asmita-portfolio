import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-paithani text-white">
      <div aria-hidden="true" className="zari-h" />
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-4 py-10">
        <p><span lang="mr" className="block font-display text-[clamp(48px,6vw,80px)] leading-[1.15] text-zari">समाप्त</span>The end, until the next meetup.</p>
        <p>{site.name}, {new Date().getFullYear()}<a href="#top" className="flex min-h-11 items-center font-bold underline underline-offset-4">Watch it again from the top</a></p>
      </div>
    </footer>
  );
}
