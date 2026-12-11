import type { MarketPageModel } from "@/lib/market-pages";

const LOCAL_NOTE: Record<string, string> = {
  pakistan:
    "Buyers in Pakistan usually compare the gold price per tola with the gold price per gram and per 10 grams, especially around weddings. Sarafa counters in the large cities move with the international spot and the rupee.",
  india:
    "The gold price in India is widely checked per gram and per 10 grams before jewellery purchases, festivals, and weddings. City rates differ by a small retail premium after the shared India screen.",
  uae:
    "The United Arab Emirates is a major gold trading market, and the Dubai screen is the reference many Gulf buyers use. The gold price today in Abu Dhabi and Sharjah is that same dirham rate plus each city's premium.",
  "saudi-arabia":
    "Gold price today in Saudi Arabia is followed in riyals by jewellery buyers and bullion desks. Riyadh, Jeddah, and Dammam share the Saudi screen, then separate by the city premium.",
  usa:
    "The gold price in the United States is the dollar quote other countries are compared with. New York, Los Angeles, Chicago, and Houston publish that US gold price today plus a small city premium.",
  uk:
    "Gold price today in the United Kingdom is quoted in pounds for investment bars and jewellery. London is the main screen, with Birmingham and Manchester listed as city rates.",
  canada:
    "Gold price today in Canada is quoted in Canadian dollars and tracked against the international US dollar spot. Toronto, Vancouver, and Montreal are the city pages on this screen.",
  australia:
    "Australia is both a gold mining country and an active investment market. The gold price today in Australia is the Australian dollar screen, with Sydney, Melbourne, and Perth as the city rates.",
  singapore:
    "Singapore is a compact bullion and jewellery market, so the country gold price and the Singapore city gold price sit close together. Buyers usually read the rate per gram in Singapore dollars.",
  malaysia:
    "Gold price today in Malaysia is quoted in ringgit per gram. Kuala Lumpur is the main screen, and Penang and Johor Bahru add their own city premiums.",
  turkey:
    "Gold is widely held in Turkey, and the gold price today is watched in lira as the currency moves. Istanbul, Ankara, and Izmir are the listed city gold prices.",
  china:
    "The gold price in China is followed by jewellery buyers and investors in yuan. Shanghai, Beijing, and Shenzhen share the China screen, then differ by the city premium.",
  japan:
    "Gold price today in Japan is quoted in yen per gram. Tokyo is the main screen, and Osaka is the other listed city rate.",
  germany:
    "Germany's gold price today is the euro screen used by investment buyers. Frankfurt, Berlin, and Munich are the city pages, each with its own retail premium.",
  "south-africa":
    "South Africa is a major gold-producing country, and the local gold price today is quoted in rand. Johannesburg and Cape Town are the city rates on this page.",
  egypt:
    "Gold price today in Egypt is followed in pounds by jewellery buyers. Cairo is the main screen, and Alexandria is priced from that Egypt average plus its city premium.",
  bangladesh:
    "In Bangladesh the gold price is discussed per gram and per bhori. This site uses its 11.6638 gram tola for that comparison. Dhaka and Chittagong are the city gold prices.",
  qatar:
    "The gold price in Qatar is a Doha retail screen quoted in riyals. Doha is the listed city, so the city gold price today is the Qatar average plus that city's premium.",
  kuwait:
    "Gold price today in Kuwait is quoted in dinars. Kuwait City is the listed souk screen, priced from the Kuwait average plus its city premium.",
  oman:
    "The gold price in Oman is followed in rials, with Muscat as the listed city. The Muscat gold price today is the Oman average plus the city premium.",
  switzerland:
    "Switzerland is a major bullion market, and the gold price today is quoted in Swiss francs. Zurich and Geneva are the city gold prices on this screen.",
  "hong-kong":
    "Hong Kong is a compact gold trading market, so the country gold price and the Hong Kong city gold price sit close together. Buyers usually read the rate per gram in Hong Kong dollars.",
  nepal:
    "In Nepal the gold price is discussed per gram and per tola. This site uses its 11.6638 gram tola for that comparison. Kathmandu and Pokhara are the city gold prices.",
  "sri-lanka":
    "Gold price today in Sri Lanka is quoted in rupees per gram. Colombo is the main screen, and Kandy adds its own city premium.",
  thailand:
    "The gold price in Thailand is followed in baht by jewellery buyers. Bangkok is the main screen, and Chiang Mai is priced from that Thailand average plus its city premium.",
  indonesia:
    "Gold price today in Indonesia is quoted in rupiah. Jakarta and Surabaya share the Indonesia screen, then separate by the city premium.",
  vietnam:
    "The gold price in Vietnam is watched in dong. Ho Chi Minh City is the main screen, and Hanoi is the other listed city gold price.",
  philippines:
    "Gold price today in the Philippines is quoted in pesos. Manila is the main screen, and Cebu adds a wider city premium.",
  "south-korea":
    "The gold price in South Korea is quoted in won per gram. Seoul is the main screen, and Busan is the other listed city rate.",
  france:
    "Gold price today in France is the euro retail screen. Paris and Lyon are the city pages, each with its own premium over the France average.",
  italy:
    "The gold price in Italy is quoted in euros. Milan is the main screen, and Rome is priced from that Italy average plus its city premium.",
  spain:
    "Gold price today in Spain is followed in euros. Madrid and Barcelona share the Spain screen, then differ by the city premium.",
  austria:
    "Austria's gold price today is a euro bullion screen, with Vienna as the listed city. The Vienna gold price today is the Austria average plus the city premium.",
  mexico:
    "Gold price today in Mexico is quoted in pesos. Mexico City is the main screen, and Guadalajara adds its own city premium.",
  brazil:
    "The gold price in Brazil is followed in reais. São Paulo is the main screen, and Rio de Janeiro is the other listed city gold price.",
  "new-zealand":
    "Gold price today in New Zealand is quoted in New Zealand dollars. Auckland and Wellington are the city rates on this page.",
  bahrain:
    "The gold price in Bahrain is a Manama retail screen quoted in dinars. Manama is the listed city, so the city gold price today is the Bahrain average plus that city's premium.",
  ghana:
    "Ghana is a gold-producing country, and the local gold price today is quoted in cedis. Accra and Kumasi are the city rates on this page.",
};

export interface CountrySeoGuide {
  heading: string;
  paragraphs: string[];
  cityHeading: string;
  cities: { href: string; name: string; label: string }[];
}

export function countrySeoGuide(page: MarketPageModel): CountrySeoGuide | null {
  if (page.kind !== "country") return null;
  const note = LOCAL_NOTE[page.countrySlug];
  if (!note) return null;
  const place = page.countryName;
  const cities = page.neighbors.map((city) => ({
    href: city.href,
    name: city.name,
    label: `Gold price today in ${city.name}`,
  }));
  const cityNames = cities.map((city) => city.name);
  const quoted = page.usesTola
    ? "per gram and per tola"
    : "per gram, per 10 grams, and per troy ounce";

  return {
    heading: `Gold price today in ${place}`,
    paragraphs: [
      note,
      `The gold price today in ${place} on this page is the country average in ${page.currencyCode}, quoted ${quoted} for 24K, 22K, 21K, and 18K. City names below are the local gold price screens: ${joinNames(cityNames)}. Each city gold price uses the same ${place} spot, tax, and duty, then adds only that city's premium.`,
      taxSentence(page.taxPercent, page.dutyPercent),
    ],
    cityHeading: `Gold price by city in ${place}`,
    cities,
  };
}

function taxSentence(tax: number, duty: number): string {
  if (tax === 0 && duty === 0) {
    return "Tax and duty on this gold price screen start at 0% until edited. They are not a live statutory feed.";
  }
  return `This gold price starts from a published bullion tax of ${tax}% and duty of ${duty}%. Those are editable starting values on the screen, not a live government feed.`;
}

function joinNames(names: string[]): string {
  if (names.length === 0) return "the listed cities";
  if (names.length === 1) return names[0] ?? "the listed city";
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}
