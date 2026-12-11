import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center bg-navy-900 px-6 text-center text-white">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-300">Error 404</p>
        <h1 className="font-display mt-4 text-6xl sm:text-8xl">Page not found.</h1>
        <p className="mx-auto mt-5 max-w-md text-white/65">The page you were looking for does not exist or has moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/" className="btn btn-clay btn-lg">Back to home</Link><Link href="/doctors" className="btn btn-outline-light btn-lg">Find a doctor</Link></div>
      </div>
    </main>
  );
}
