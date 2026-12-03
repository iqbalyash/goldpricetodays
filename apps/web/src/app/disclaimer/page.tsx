import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Disclaimer · GoldPriceTodays.com",
  description:
    "Gold prices on GoldPriceTodays.com are indicative. They are not a dealer quote, an offer to buy or sell gold, or financial advice.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <LegalPage
      id="disclaimer-heading"
      title="Disclaimer"
      intro="GoldPriceTodays.com publishes gold prices and explanations so visitors can follow the market. Read this page before you rely on a figure, a calculator, or a country rate."
    >
      <LegalSection title="Indicative prices">
        <p>
          Rates on this website are indicative. They are not an offer to buy or sell gold, not a quote from a bullion
          dealer or jewelry shop, and not a price you can require a seller to honor.
        </p>
        <p>
          A country or city rate starts from the international fine-gold spot, converts it with an exchange rate, then
          applies that market&apos;s duty, tax, and any city premium. Shop prices can be higher or lower because of
          making charges, dealer margins, local taxes, rounding, and the dealer&apos;s own spread.
        </p>
      </LegalSection>
      <LegalSection title="Not advice">
        <p>
          Nothing on this website is financial, investment, tax, or legal advice. Gold prices rise and fall. Past
          prices, including a 30-day history when it is shown, do not predict future prices.
        </p>
        <p>
          The Zakat calculator is an estimate using a nisab of 87.48 grams and 2.5 percent of the 24K rate. It is not
          a religious ruling. Confirm Zakat with a qualified advisor before you pay it.
        </p>
      </LegalSection>
      <LegalSection title="Calculators">
        <p>
          The jewellery bill, old-gold exchange, and Zakat tools estimate a result from the rate, weight, purity, and
          charges you select. Making charges and tax on the jewellery bill can be edited. The result is a guide for
          comparison, not the amount a shop must pay or charge.
        </p>
      </LegalSection>
      <LegalSection title="Market data">
        <p>
          Spot prices, exchange rates, and historical series come from third-party market feeds. A feed can be
          delayed, incomplete, or unavailable. When a feed does not respond, the affected cards or chart are omitted
          rather than filled with an estimated number.
        </p>
        <p>
          24K is treated as fine gold. 22K, 21K, and 18K are 22/24, 21/24, and 18/24 of that fine-gold price. One
          troy ounce is 31.1034768 grams. One tola is 11.6638 grams. A kilogram price is 1,000 times the gram price.
        </p>
      </LegalSection>
      <LegalSection title="Your decision">
        <p>
          Check the latest rate with the dealer or exchange where you intend to buy or sell, and confirm purity,
          weight, charges, and taxes before you complete a transaction. GoldPriceTodays.com is not responsible for
          a trading loss, a difference from a shop price, or a decision made using these pages.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
