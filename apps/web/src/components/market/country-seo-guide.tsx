import Link from "next/link";
import { countrySeoGuide } from "@/lib/country-seo";
import type { MarketPageModel } from "@/lib/market-pages";

export function CountrySeoGuide({ page }: { page: MarketPageModel }) {
  const guide = countrySeoGuide(page);
  if (!guide) return null;

  return (
    <section className="glass rounded-2xl px-5 py-5" aria-labelledby="country-seo-heading">
      <h2 id="country-seo-heading" className="font-display text-xl font-semibold text-[#F8FAFC]">
        {guide.heading}
      </h2>
      <div className="mt-3 max-w-3xl space-y-3 text-sm leading-6 text-[#94A3B8]">
        {guide.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <h3 className="font-display mt-6 text-lg font-semibold text-[#F8FAFC]">{guide.cityHeading}</h3>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {guide.cities.map((city) => (
          <li key={city.href}>
            <Link
              href={city.href}
              className="block rounded-full border border-white/10 px-3 py-2 text-sm text-[#F8FAFC] transition hover:border-amber-400/40 hover:text-[#FDE68A]"
            >
              {city.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
