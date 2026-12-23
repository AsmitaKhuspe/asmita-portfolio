import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-dusk text-white">
      <div className="wrap text-center">
        <h1 className="text-[clamp(56px,9vw,120px)] leading-none text-sun">Wrong theatre</h1>
        <p className="mx-auto mt-5 max-w-md">This page isn’t in the play (404). Somebody cut the scene, or it was never written.</p>
        <Link href="/" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-sun px-6 font-bold text-plum">Back to the show</Link>
      </div>
    </main>
  );
}
