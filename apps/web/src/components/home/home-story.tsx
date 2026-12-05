import Link from "next/link";

const COUNTRY_GUIDES = [
  {
    title: "Gold Price in the United States",
    href: "/gold-price/usa",
    body: "The United States is one of the major markets for gold investment and trading. Gold prices are commonly quoted in US dollars, and international gold market movements play an important role in determining local rates.",
  },
  {
    title: "Gold Price in the United Kingdom",
    href: "/gold-price/uk",
    body: "Gold is widely used for investment and jewelry in the United Kingdom. Local gold prices are commonly displayed in British pounds and may change with international gold prices and currency movements.",
  },
  {
    title: "Gold Price in Pakistan",
    href: "/gold-price/pakistan",
    body: "Gold is popular in Pakistan for jewelry, savings, and traditional occasions. Local gold rates are often discussed per tola and per 10 grams. Prices can change according to international gold rates and the exchange rate of the Pakistani rupee.",
  },
  {
    title: "Gold Price in India",
    href: "/gold-price/india",
    body: "India has a strong gold market, with demand influenced by jewelry purchases, festivals, weddings, and investment needs. Gold prices are commonly checked per gram and per 10 grams.",
  },
  {
    title: "Gold Price in the United Arab Emirates",
    href: "/gold-price/uae",
    body: "The United Arab Emirates is an important gold trading and jewelry market. Many buyers check daily gold rates before purchasing jewelry or investment gold.",
  },
  {
    title: "Gold Price in Saudi Arabia",
    href: "/gold-price/saudi-arabia",
    body: "Gold is widely purchased and traded in Saudi Arabia. Local prices are influenced by international gold rates, currency conditions, and local market factors.",
  },
  {
    title: "Gold Price in Canada",
    href: "/gold-price/canada",
    body: "Gold is an important investment asset in Canada. Buyers and investors often follow gold prices in Canadian dollars and compare them with international market rates.",
  },
  {
    title: "Gold Price in Australia",
    href: "/gold-price/australia",
    body: "Australia has a major gold mining industry and an active gold investment market. Gold prices are commonly followed in Australian dollars and are influenced by international market movements.",
  },
] as const;

const UNITS = [
  ["Gold price per gram", "Useful for checking the value of smaller quantities of gold."],
  ["Gold price per ounce", "Commonly used in international gold trading. One troy ounce equals 31.1034768 grams."],
  ["Gold price per tola", "Popular in Pakistan and India. One standard tola equals 11.6638 grams."],
  ["Gold price per kilogram", "Useful for large quantities and investment-related calculations. One kilogram is 1,000 grams."],
  ["Gold price per 10 grams", "A common measurement in several international and regional gold markets."],
] as const;

const KARATS = [
  ["24K gold price today", "24K gold is nearly pure gold, containing approximately 99.9% gold. It is commonly used for gold bars, coins, and investment products. Because of its high purity, 24K gold is generally softer than lower-karat gold."],
  ["22K gold price today", "22K gold contains approximately 91.67% pure gold and is commonly used in jewelry. It offers a balance between gold purity and durability, and it is especially popular in South Asian and Middle Eastern jewelry markets."],
  ["21K gold price today", "21K gold contains 87.5% pure gold. It is commonly used in jewelry in some Middle Eastern markets."],
  ["18K gold price today", "18K gold contains 75% pure gold, with the remaining 25% made up of other metals. It is commonly used in jewelry because it offers greater durability and can be produced in different colors."],
  ["14K gold price today", "14K gold contains approximately 58.33% pure gold. It is often used in jewelry because it provides a practical combination of gold content, strength, and affordability."],
] as const;

const FACTORS = [
  ["Global supply and demand", "Gold supply and demand play an important role in determining its market price. Changes in jewelry demand, investment demand, and gold production can influence prices."],
  ["US dollar movements", "International gold prices are commonly quoted in US dollars. Changes in the value of the dollar can influence gold prices and affect buyers in other countries."],
  ["Inflation", "Gold is often considered a store of value during periods of inflation. Changes in inflation expectations can influence investor interest in gold."],
  ["Interest rates", "Interest rate decisions can affect the demand for gold. Since gold does not pay interest, changes in the returns available from other assets may influence investment decisions."],
  ["Central bank activities", "Central banks around the world hold gold as part of their reserves. Their gold purchases and sales can influence market sentiment and demand."],
  ["Global economic and political events", "Economic uncertainty, financial market instability, and geopolitical tensions can increase interest in gold as a safe-haven asset."],
] as const;

const HOME_FAQ = [
  {
    question: "What is the gold price today?",
    answer:
      "The gold price today is the current market value of gold. It changes regularly according to international market conditions, currency movements, supply, and demand. You can check the latest available gold rates on GoldPriceTodays.com.",
  },
  {
    question: "How much does one gram of gold cost?",
    answer:
      "The price of one gram of gold depends on its purity, the current market rate, and the currency being used. 24K gold generally costs more per gram than 22K or 18K gold because it contains a higher percentage of pure gold.",
  },
  {
    question: "Why does the gold price change every day?",
    answer:
      "Gold prices change because of market demand, economic conditions, inflation expectations, interest rates, currency movements, and global events. These factors can cause gold prices to rise or fall during market trading.",
  },
  {
    question: "Is gold price the same worldwide?",
    answer:
      "International gold prices provide a common market reference, but local gold prices can differ because of currency exchange rates, taxes, import duties, transportation costs, and local market conditions.",
  },
  {
    question: "What is the difference between 24K and 22K gold?",
    answer:
      "24K gold is nearly pure gold, while 22K gold contains approximately 91.67% pure gold. 22K gold is commonly used for jewelry because it is generally more durable than 24K gold.",
  },
  {
    question: "How can I calculate the value of my gold?",
    answer:
      "You can estimate your gold value by multiplying its weight by the price per gram for its purity. For a more accurate estimate, also consider making charges, taxes, and dealer fees.",
  },
  {
    question: "Is gold a good investment?",
    answer:
      "Gold is considered an important investment asset by many people. Its market price can rise or fall, and returns are never guaranteed. Before making an investment decision, consider your financial goals, risk tolerance, and market conditions.",
  },
  {
    question: "Where can I check live gold prices?",
    answer:
      "You can explore the latest available gold prices, country rates, purity levels, and historical gold price information on GoldPriceTodays.com.",
  },
] as const;

export function WelcomeCopy() {
  return (
    <div className="mt-4 max-w-3xl space-y-3 text-sm leading-6 text-[#94A3B8]">
      <p>
        Welcome to GoldPriceTodays.com, your destination for checking gold prices around the world. Whether you
        are a gold buyer, seller, investor, jewelry lover, or simply interested in the gold market, this site helps
        you stay informed about the latest gold rates.
      </p>
      <p>
        Gold prices change regularly due to market conditions, global demand, currency movements, and other economic
        factors. Knowing the current gold price can help you make better decisions when buying, selling, or following
        the precious metals market.
      </p>
      <p>
        The aim is to make gold price information simple, clear, and easy to understand. You can explore gold rates
        in different countries, check prices by karat and weight, review historical price trends, and learn more
        about the global gold market.
      </p>
    </div>
  );
}

export function WorldCopy() {
  return (
    <section aria-labelledby="world-heading" className="max-w-3xl">
      <h2 id="world-heading" className="font-display text-xl font-semibold tracking-tight text-[#F8FAFC]">
        Today&apos;s gold price around the world
      </h2>
      <div className="mt-3 space-y-3 text-sm leading-6 text-[#94A3B8]">
        <p>
          Gold is one of the most valuable and widely traded precious metals in the world. Its price is followed by
          investors, jewelers, traders, and ordinary buyers.
        </p>
        <p>
          The gold price today can vary from one country to another because of differences in local currencies,
          taxes, import duties, and market conditions. International gold prices are generally influenced by the
          global gold market.
        </p>
        <p>
          The table below shows those country and city rates in local currency and in US dollars. Whether you want
          the price of one gram or a larger quantity, the latest rate is the place to start a comparison.
        </p>
      </div>
    </section>
  );
}

export function UnitCopy() {
  return (
    <section aria-labelledby="units-heading">
      <h2 id="units-heading" className="font-display text-xl font-semibold tracking-tight text-[#F8FAFC]">
        Live gold price per gram, ounce, and kilogram
      </h2>
      <div className="mt-3 max-w-3xl space-y-3 text-sm leading-6 text-[#94A3B8]">
        <p>
          Gold is sold and measured using different weight units around the world. The most common measurements
          include grams, troy ounces, tolas, and kilograms.
        </p>
        <p>
          The gold price per gram is especially useful for people buying small amounts of gold or jewelry. The price
          per troy ounce is widely used in international gold markets, while kilogram prices are often relevant to
          larger gold transactions.
        </p>
      </div>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {UNITS.map(([title, body]) => (
          <li key={title} className="glass rounded-2xl p-4">
            <h3 className="font-display text-base font-semibold text-[#F8FAFC]">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-[#94A3B8]">{body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CountryCopy() {
  return (
    <section aria-labelledby="countries-heading">
      <h2 id="countries-heading" className="font-display text-xl font-semibold tracking-tight text-[#F8FAFC]">
        Gold price today by country
      </h2>
      <div className="mt-3 max-w-3xl space-y-3 text-sm leading-6 text-[#94A3B8]">
        <p>
          Gold prices are followed in almost every part of the world. Although international market prices influence
          local rates, the final price can differ between countries.
        </p>
        <p>
          Exchange rates, government taxes, import duties, transportation costs, and local demand can all affect the
          price of gold. Open a listed market to see its local rate.
        </p>
      </div>
      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {COUNTRY_GUIDES.map((country) => (
          <li key={country.title} className="glass rounded-2xl p-5">
            <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
              {country.href ? (
                <Link href={country.href} className="transition hover:text-[#FDE68A]">
                  {country.title}
                </Link>
              ) : (
                country.title
              )}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#94A3B8]">{country.body}</p>
            {country.href ? (
              <Link
                href={country.href}
                className="mt-4 inline-flex rounded-full border border-white/10 px-3 py-1 text-sm text-[#F8FAFC] transition hover:border-amber-400/40 hover:text-[#FDE68A]"
              >
                View today&apos;s rate
              </Link>
            ) : (
              <p className="mt-4 text-xs tracking-wide text-[#F59E0B] uppercase">Compare with the USD spot above</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function KaratCopy() {
  return (
    <section aria-labelledby="karat-heading">
      <h2 id="karat-heading" className="font-display text-xl font-semibold tracking-tight text-[#F8FAFC]">
        24K, 22K, 21K, and 18K gold prices today
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-[#94A3B8]">
        Gold is available in different purity levels, commonly known as karats. The karat system tells buyers how
        much pure gold is present. The higher the karat number, the greater the percentage of pure gold. The live
        cards on this page price 24K, 22K, 21K, and 18K. 14K is included here as a jewelry purity.
      </p>
      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {KARATS.map(([title, body]) => (
          <li key={title} className="glass rounded-2xl p-5">
            <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-[#94A3B8]">{body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CalculatorCopy() {
  return (
    <section aria-labelledby="calculator-heading">
      <h2 id="calculator-heading" className="font-display text-xl font-semibold tracking-tight text-[#F8FAFC]">
        Gold price calculator
      </h2>
      <div className="mt-3 max-w-3xl space-y-3 text-sm leading-6 text-[#94A3B8]">
        <p>
          A gold price calculator can help you estimate the value of gold according to its weight, purity, and
          current market rate. Whether you own gold jewelry, coins, or bars, calculating the estimated gold value
          can make price comparisons easier.
        </p>
        <p>
          To calculate the approximate value of gold, you need its weight, karat, and the current price of pure
          gold. 24K gold has a higher pure gold content than 18K gold, so the same weight of 24K gold is generally
          worth more than 18K gold on the same market price.
        </p>
      </div>
      <p className="num glass mt-4 inline-block rounded-2xl px-4 py-3 text-sm text-[#FDE68A]">
        Estimated gold value = gold weight × gold price per gram
      </p>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-[#94A3B8]">
        For gold with lower purity, the calculation also accounts for its gold content. The final selling or buying
        price may differ because of making charges, dealer margins, taxes, and other local costs.
      </p>
    </section>
  );
}

export function HistoryCopy() {
  return (
    <section aria-labelledby="history-heading" className="max-w-3xl">
      <h2 id="history-heading" className="font-display text-xl font-semibold tracking-tight text-[#F8FAFC]">
        Historical gold prices and market trends
      </h2>
      <div className="mt-3 space-y-3 text-sm leading-6 text-[#94A3B8]">
        <p>
          Studying historical gold prices can help visitors understand how the gold market has changed over time.
          Gold prices move up and down with economic conditions, investor demand, interest rates, inflation, currency
          movements, and global events.
        </p>
        <p>
          Daily gold price history helps compare the latest rates with previous market prices. The 30-day series in
          the calculator above shows short-term movement in the international troy-ounce price when that history
          feed is available.
        </p>
        <p>
          A yearly view highlights longer-term increases, decreases, and calmer periods. Comparing prices across
          different years gives a wider picture of market performance. Past gold prices do not guarantee future
          results.
        </p>
      </div>
    </section>
  );
}

export function FactorCopy() {
  return (
    <section aria-labelledby="factors-heading">
      <h2 id="factors-heading" className="font-display text-xl font-semibold tracking-tight text-[#F8FAFC]">
        Factors that affect gold prices
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-[#94A3B8]">
        Gold prices are influenced by several economic and financial factors. These factors work together, and no
        single factor explains every movement in the gold market.
      </p>
      <ol className="mt-4 grid gap-3 md:grid-cols-2">
        {FACTORS.map(([title, body], index) => (
          <li key={title} className="glass rounded-2xl p-5">
            <p className="foil inline-flex rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide uppercase">
              {index + 1}
            </p>
            <h3 className="font-display mt-3 text-lg font-semibold text-[#F8FAFC]">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-[#94A3B8]">{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function PurityCopy() {
  return (
    <section aria-labelledby="purity-heading" className="max-w-3xl">
      <h2 id="purity-heading" className="font-display text-xl font-semibold tracking-tight text-[#F8FAFC]">
        Understanding gold purity and measurements
      </h2>
      <div className="mt-3 space-y-3 text-sm leading-6 text-[#94A3B8]">
        <p>
          Before buying or selling gold, it helps to understand gold purity and weight. Purity is usually expressed
          in karats. Weight can be measured in grams, troy ounces, tolas, and kilograms.
        </p>
        <p>
          24K gold is nearly pure gold and contains approximately 99.9% gold. It is commonly used in investment bars
          and coins. 22K gold contains approximately 91.67% pure gold. 18K gold contains 75% pure gold. Lower-karat
          gold contains a higher percentage of other metals, which can make it more suitable for everyday jewelry.
        </p>
        <p>One troy ounce equals 31.1034768 grams, the standard weight used in international precious-metal markets.</p>
        <p>
          The gold spot price is the current market price for gold in the international market. The retail price is
          the amount a customer may pay at a dealer or jewelry store. It may include making charges, taxes, dealer
          margins, and other costs.
        </p>
      </div>
    </section>
  );
}

export function HomeFaq() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQ.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section aria-labelledby="gold-faq-heading" className="max-w-3xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <h2 id="gold-faq-heading" className="font-display text-xl font-semibold tracking-tight text-[#F8FAFC]">
        Frequently asked questions about gold prices
      </h2>
      <div className="glass mt-4 space-y-2 rounded-2xl p-4">
        {HOME_FAQ.map((item) => (
          <details
            key={item.question}
            className="faq-item group rounded-xl border border-white/10 bg-white/[0.03] px-4 open:border-amber-500/40 open:bg-white/[0.05]"
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-3.5 text-left [&::-webkit-details-marker]:hidden">
              <span className="text-base font-medium text-[#F8FAFC]">{item.question}</span>
              <span className="faq-chevron mt-0.5 inline-flex h-5 w-5 shrink-0 text-[#F59E0B]">
                <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5">
                  <path
                    fill="currentColor"
                    d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                  />
                </svg>
              </span>
            </summary>
            <p className="pb-4 text-sm leading-6 text-[#94A3B8]">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
