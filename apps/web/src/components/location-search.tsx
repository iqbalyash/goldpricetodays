"use client";

import { formatCurrency, TOLA_GRAMS } from "@goldpricetodays/shared";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { SearchPlace } from "@/lib/location-search";

export function LocationSearch({ places }: { places: SearchPlace[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const results = useMemo(() => rankPlaces(places, query), [places, query]);
  const featured = results[active] ?? results[0];
  const visible = open && query.trim().length > 0;

  useEffect(() => {
    setOpen(false);
    setQuery("");
  }, [pathname]);

  useEffect(() => {
    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, []);

  function choose(place: SearchPlace) {
    setOpen(false);
    setQuery("");
    router.push(place.href);
  }

  return (
    <div ref={rootRef} className="relative min-w-0 flex-1">
      <label className="sr-only" htmlFor={`${listId}-input`}>
        Search a country or city gold price
      </label>
      <input
        id={`${listId}-input`}
        role="combobox"
        aria-expanded={visible}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={visible && featured ? `${listId}-${results[active]?.key}` : undefined}
        value={query}
        placeholder="Search country or city"
        className="w-full rounded-full border border-white/10 bg-black/40 px-4 py-2 text-sm text-[#F8FAFC] outline-none placeholder:text-[#94A3B8] focus:border-amber-400/70 focus:shadow-[0_0_25px_rgba(245,158,11,0.22)]"
        onChange={(event) => {
          setQuery(event.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(event) => {
          if (!visible) return;
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setActive((index) => Math.min(index + 1, results.length - 1));
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActive((index) => Math.max(index - 1, 0));
          } else if (event.key === "Enter" && results[active]) {
            event.preventDefault();
            choose(results[active]);
          } else if (event.key === "Escape") {
            setOpen(false);
          }
        }}
      />
      {visible ? (
        <div className="fixed inset-x-4 top-16 z-50 sm:absolute sm:inset-x-auto sm:top-[calc(100%+0.5rem)] sm:left-0 sm:w-full sm:max-w-md">
          {results.length === 0 ? (
            <p className="rounded-2xl border border-white/10 bg-[#07090E] px-4 py-3 text-sm text-[#94A3B8] shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
              No listed market matches “{query.trim()}”.
            </p>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-amber-400/25 bg-[#07090E] shadow-[0_20px_50px_rgba(0,0,0,0.65),0_0_25px_rgba(245,158,11,0.18)]">
              {featured ? <PriceTicket place={featured} /> : null}
              <ul id={listId} role="listbox" aria-label="Matching gold markets" className="max-h-80 overflow-auto">
                {results.map((place, index) => (
                  <li key={place.key} role="presentation">
                    <Link
                      id={`${listId}-${place.key}`}
                      role="option"
                      aria-selected={index === active}
                      href={place.href}
                      className={`flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 ${
                        index === active ? "bg-amber-500/10" : "hover:bg-white/[0.04]"
                      }`}
                      onMouseEnter={() => setActive(index)}
                      onClick={() => setOpen(false)}
                    >
                      <span>
                        <span className="block text-sm font-medium text-[#F8FAFC]">{place.name}</span>
                        <span className="block text-xs text-[#94A3B8]">
                          {place.kind === "city" ? place.country : "Country average"}
                        </span>
                      </span>
                      <span className="shrink-0 text-right">
                        <span className="block text-[0.65rem] tracking-wide text-[#F59E0B] uppercase">24K today</span>
                        <span className="num block text-sm font-semibold text-[#FDE68A]">{money(place)}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}

function PriceTicket({ place }: { place: SearchPlace }) {
  return (
    <Link href={place.href} className="relative block overflow-hidden px-4 py-4">
      <span aria-hidden="true" className="pointer-events-none absolute top-0 right-0 h-24 w-24 bg-gradient-to-bl from-white/15 to-transparent" />
      <span className="foil inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.16em] uppercase">
        Gold price today
      </span>
      <span className="mt-3 flex items-end justify-between gap-3">
        <span>
          <span className="font-display block text-lg font-semibold text-[#F8FAFC]">{place.name}</span>
          <span className="block text-xs text-[#94A3B8]">
            {place.kind === "city" ? `${place.country} · city rate` : `${place.country} · country average`}
          </span>
        </span>
        <span className="shrink-0 text-right">
          <span className="num block text-xl font-semibold text-[#FDE68A]">{money(place)}</span>
          <span className="block text-[0.65rem] tracking-wide text-[#94A3B8] uppercase">24K / gram</span>
        </span>
      </span>
      <span className="mt-3 flex flex-wrap gap-2 text-xs text-[#94A3B8]">
        <span className="rounded-full border border-white/10 px-2 py-1">22K {money(place, "k22")} / g</span>
        {place.usesTola && place.k24 !== null ? (
          <span className="rounded-full border border-white/10 px-2 py-1">
            24K {formatCurrency(place.k24 * TOLA_GRAMS, place.currencyCode, place.currencySymbol)} / tola
          </span>
        ) : null}
      </span>
    </Link>
  );
}

function money(place: SearchPlace, karat: "k24" | "k22" = "k24") {
  const amount = place[karat];
  if (amount === null) return "Rate unavailable";
  return formatCurrency(amount, place.currencyCode, place.currencySymbol);
}

function rankPlaces(places: SearchPlace[], query: string): SearchPlace[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  return places
    .map((place) => ({ place, score: scorePlace(place, needle) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.place.name.localeCompare(b.place.name))
    .slice(0, 6)
    .map((item) => item.place);
}

function scorePlace(place: SearchPlace, needle: string): number {
  const name = place.name.toLowerCase();
  const country = place.country.toLowerCase();
  const tokens = place.searchText.split(/\s+/);
  if (name === needle || country === needle) return 100;
  if (place.kind === "country" && tokens.includes(needle)) return 90;
  if (name.startsWith(needle)) return 80;
  if (country.startsWith(needle) && place.kind === "country") return 70;
  if (name.includes(needle)) return 50;
  if (tokens.includes(needle)) return 40;
  if (place.searchText.includes(needle)) return 30;
  return 0;
}
