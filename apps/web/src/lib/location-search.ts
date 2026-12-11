import { loadPricingContext, resolveGramPrices } from "@/lib/homepage-data";
import { seedMarkets } from "@/lib/markets";

const ALIASES: Record<string, string> = {
  pakistan: "pk pkr rupee",
  india: "inr rupee bharat",
  uae: "emirates dubai aed dirham",
  "saudi-arabia": "ksa saudi sar riyal",
  usa: "us america united states usd dollar",
  uk: "britain england united kingdom gbp pound london",
  canada: "ca cad canadian dollar toronto vancouver montreal",
  australia: "au aud australian dollar sydney melbourne perth",
  singapore: "sg sgd",
  malaysia: "my myr ringgit kuala lumpur",
  turkey: "tr try lira turkiye istanbul",
  china: "cn cny yuan rmb renminbi shanghai beijing",
  japan: "jp jpy yen tokyo",
  germany: "de eur euro frankfurt berlin",
  "south-africa": "za zar rand johannesburg",
  egypt: "eg egp cairo",
  bangladesh: "bd bdt taka dhaka bhori",
  qatar: "qa qar riyal doha",
  kuwait: "kw kwd dinar",
  oman: "om omr rial muscat",
  switzerland: "ch chf franc swiss zurich geneva",
  "hong-kong": "hk hkd hongkong",
  nepal: "np npr rupee kathmandu tola pokhara",
  "sri-lanka": "lk lkr rupee colombo ceylon",
  thailand: "th thb baht bangkok",
  indonesia: "id idr rupiah jakarta",
  vietnam: "vn vnd dong hanoi saigon",
  philippines: "ph php peso manila",
  "south-korea": "kr krw won seoul korea",
  france: "fr eur euro paris",
  italy: "it eur euro rome milan",
  spain: "es eur euro madrid barcelona",
  austria: "at eur euro vienna",
  mexico: "mx mxn peso",
  brazil: "br brl real sao paulo rio",
  "new-zealand": "nz nzd dollar auckland wellington",
  bahrain: "bh bhd dinar manama",
  ghana: "gh ghs cedi accra kumasi",
};

export interface SearchPlace {
  key: string;
  name: string;
  country: string;
  kind: "country" | "city";
  href: string;
  searchText: string;
  currencyCode: string;
  currencySymbol: string;
  usesTola: boolean;
  k24: number | null;
  k22: number | null;
}

export async function buildSearchPlaces(): Promise<SearchPlace[]> {
  const context = await loadPricingContext();
  const places: SearchPlace[] = [];

  for (const market of seedMarkets) {
    const countryQuote = resolveGramPrices(market, null, context);
    places.push({
      key: market.slug,
      name: market.name,
      country: market.name,
      kind: "country",
      href: `/gold-price/${market.slug}`,
      searchText: `${market.name} ${market.slug} ${ALIASES[market.slug] ?? ""}`.toLowerCase(),
      currencyCode: market.currencyCode,
      currencySymbol: market.currencySymbol,
      usesTola: market.usesTola,
      k24: countryQuote?.grams.k24 ?? null,
      k22: countryQuote?.grams.k22 ?? null,
    });

    for (const city of market.cities) {
      const cityQuote = resolveGramPrices(market, city.slug, context);
      places.push({
        key: `${market.slug}/${city.slug}`,
        name: city.name,
        country: market.name,
        kind: "city",
        href: `/gold-price/${market.slug}/${city.slug}`,
        searchText: `${city.name} ${city.slug.replaceAll("-", " ")} ${market.name}`.toLowerCase(),
        currencyCode: market.currencyCode,
        currencySymbol: market.currencySymbol,
        usesTola: market.usesTola,
        k24: cityQuote?.grams.k24 ?? null,
        k22: cityQuote?.grams.k22 ?? null,
      });
    }
  }

  return places;
}
