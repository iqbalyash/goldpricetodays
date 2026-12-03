import Link from "next/link";
import type { ReactNode } from "react";

export function LegalPage({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem]" />
      <article className="mx-auto flex max-w-3xl flex-col gap-8 px-5 py-8">
        <header>
          <h1 id={id} className="metal-title font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 text-sm leading-6 text-[#94A3B8]">{intro}</p>
          <p className="mt-3 text-xs tracking-wide text-[#F59E0B] uppercase">Updated 4 December 2026</p>
        </header>
        <div className="space-y-3">{children}</div>
        <nav aria-label="Related pages" className="flex flex-wrap gap-2 text-sm">
          <Link href="/" className="rounded-full border border-white/10 px-3 py-1 text-[#F8FAFC] transition hover:border-amber-400/40 hover:text-[#FDE68A]">
            Today&apos;s gold prices
          </Link>
          <Link href="/about" className="rounded-full border border-white/10 px-3 py-1 text-[#F8FAFC] transition hover:border-amber-400/40 hover:text-[#FDE68A]">
            About
          </Link>
          <Link href="/disclaimer" className="rounded-full border border-white/10 px-3 py-1 text-[#F8FAFC] transition hover:border-amber-400/40 hover:text-[#FDE68A]">
            Disclaimer
          </Link>
          <Link href="/privacy" className="rounded-full border border-white/10 px-3 py-1 text-[#F8FAFC] transition hover:border-amber-400/40 hover:text-[#FDE68A]">
            Privacy policy
          </Link>
        </nav>
      </article>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="glass rounded-2xl p-5">
      <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">{title}</h2>
      <div className="mt-2 space-y-3 text-sm leading-6 text-[#94A3B8]">{children}</div>
    </section>
  );
}
