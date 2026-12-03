import type { Metadata } from "next";
import Link from "next/link";
import { seedMarkets } from "@/lib/markets";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About GoldPriceTodays.com",
  description:
    "GoldPriceTodays.com explains gold prices, purity, weight units, and market trends for buyers, sellers, and investors.",
  path: "/about",
});

const SECTIONS = [
  {
    badge: "Mission",
    title: "Our Mission",
    body: "Our mission is to help visitors understand gold prices through clear information, useful tools, and easy-to-follow market updates.",
  },
  {
    badge: "Prices",
    title: "How We Present Gold Prices",
    body: "Gold prices can be displayed in different currencies, weight units, and purity levels. Our aim is to organize this information in a clear format so visitors can compare rates more easily.",
  },
  {
    badge: "Commitment",
    title: "Our Commitment to Visitors",
    body: "We aim to make gold price information simple, helpful, and accessible. Visitors should always check the latest available rates and understand that actual buying and selling prices may vary between dealers and locations.",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="relative">
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem]" />
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-8">
        <section aria-labelledby="about-heading" className="max-w-3xl">
          <h1
            id="about-heading"
            className="metal-title font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            About GoldPriceTodays.com
          </h1>
          <div className="mt-4 space-y-3 text-sm leading-6 text-[#94A3B8]">
            <p>
              GoldPriceTodays.com aims to make gold price information accessible and easy to understand for people
              around the world.
            </p>
            <p>
              Our goal is to provide useful information about gold prices, gold purity, weight measurements,
              historical market trends, and factors that influence gold rates.
            </p>
            <p>
              We believe that checking gold prices should be simple for everyone, whether they are buying jewelry,
              selling gold, following the precious metals market, or learning about gold as an investment asset.
            </p>
          </div>
        </section>

        <div className="grid gap-3 md:grid-cols-3">
          {SECTIONS.map((section) => (
            <section key={section.title} className="glass rounded-2xl p-5" aria-labelledby={section.title}>
              <p className="foil inline-flex rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide uppercase">
                {section.badge}
              </p>
              <h2 id={section.title} className="font-display mt-3 text-lg font-semibold text-[#F8FAFC]">
                {section.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#94A3B8]">{section.body}</p>
            </section>
          ))}
        </div>

        <section aria-labelledby="about-markets-heading" className="glass rounded-2xl p-5">
          <h2 id="about-markets-heading" className="font-display text-lg font-semibold text-[#F8FAFC]">
            Gold prices by country
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {seedMarkets.map((market) => (
              <li key={market.slug}>
                <Link
                  href={`/gold-price/${market.slug}`}
                  className="inline-flex rounded-full border border-white/10 px-3 py-1 text-sm text-[#F8FAFC] transition hover:border-amber-400/40 hover:text-[#FDE68A]"
                >
                  Gold price in {market.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="glass rounded-2xl p-5">
          <p className="font-display text-lg font-semibold text-[#F8FAFC]">
            GoldPriceTodays.com – Your Guide to Gold Prices Around the World.
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex rounded-full border border-white/10 px-3 py-1 text-sm text-[#F8FAFC] transition hover:border-amber-400/40 hover:text-[#FDE68A]"
          >
            Today&apos;s gold prices
          </Link>
        </section>
      </div>
    </div>
  );
}
