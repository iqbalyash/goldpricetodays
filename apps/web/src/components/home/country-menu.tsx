"use client";

import { useRouter } from "next/navigation";

export function CountryMenu({ markets }: { markets: { slug: string; name: string }[] }) {
  const router = useRouter();

  return (
    <label className="shrink-0 text-sm">
      <span className="sr-only">Top countries</span>
      <select
        aria-label="Top countries"
        className="field w-auto min-w-44 cursor-pointer rounded-full py-1 pr-8 text-sm"
        defaultValue=""
        onChange={(event) => {
          const slug = event.target.value;
          if (slug) router.push(`/gold-price/${slug}`);
        }}
      >
        <option value="">Countries</option>
        {markets.map((market) => (
          <option key={market.slug} value={market.slug}>
            {market.name}
          </option>
        ))}
      </select>
    </label>
  );
}
