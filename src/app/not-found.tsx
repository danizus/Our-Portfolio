import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#050505] text-[#FFFFFF] flex flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#71717A]">
        404
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">Page not found</h1>
      <Link
        href="/"
        className="mt-6 inline-flex items-center px-5 py-2.5 rounded-md bg-[#FFFFFF] text-[#09090B] text-sm font-medium hover:bg-[#E5E7EB] transition-colors"
      >
        Back to Home
      </Link>
    </main>
  );
}
