import type { Metadata } from "next";
import Link from "next/link";
import { seedMarkets } from "@/lib/markets";

export const metadata: Metadata = {
  title: { absolute: "Page not found · GoldPriceTodays.com" },
  description:
    "That gold market is not listed. See today's prices for Pakistan, India, the UAE, Saudi Arabia, the United States, and the United Kingdom.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="glass mx-auto mt-10 max-w-xl rounded-3xl px-6 py-10">
      <h1 className="metal-title font-display text-3xl">That market is not listed</h1>
      <p className="mt-2 text-sm leading-6 text-[#94A3B8]">
        Open a listed gold price, or return to today&apos;s worldwide rates.
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        <li>
          <Link href="/" className="inline-flex rounded-full border border-white/10 px-3 py-1 text-sm text-[#FDE68A]">
            Worldwide gold price today
          </Link>
        </li>
        {seedMarkets.map((market) => (
          <li key={market.slug}>
            <Link
              href={`/gold-price/${market.slug}`}
              className="inline-flex rounded-full border border-white/10 px-3 py-1 text-sm text-[#F8FAFC] transition hover:text-[#FDE68A]"
            >
              Gold price in {market.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
