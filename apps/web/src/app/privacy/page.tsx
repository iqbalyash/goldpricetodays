import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy · GoldPriceTodays.com",
  description:
    "GoldPriceTodays.com does not ask visitors to create an account or submit personal details. Read how the site is delivered.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      id="privacy-heading"
      title="Privacy policy"
      intro="GoldPriceTodays.com is a public gold-price website. You can read the rates, country pages, and calculators without creating an account or sending us your name, email address, or payment details."
    >
      <LegalSection title="Information you do not submit">
        <p>
          The site has no account registration, newsletter form, or checkout. Calculator entries, such as a weight or
          a making-charge percentage, stay in your browser for that visit. They are not stored in a GoldPriceTodays.com
          customer database.
        </p>
      </LegalSection>
      <LegalSection title="Information used to deliver the site">
        <p>
          The site is hosted on Cloudflare. Delivering a page and protecting the site from abuse can involve technical
          request data such as your IP address, browser type, and the address of the page you requested. That data is
          handled by the hosting network as part of serving the website. GoldPriceTodays.com does not use it to build
          an advertising profile.
        </p>
        <p>
          Gold and currency figures are requested by the site from market-data providers. Those requests are for
          prices, not for your name or account details.
        </p>
      </LegalSection>
      <LegalSection title="Cookies">
        <p>
          GoldPriceTodays.com does not set its own analytics or advertising cookies. The hosting network may use
          technical cookies or similar data that are required to deliver and secure the site. You can control cookies
          in your browser.
        </p>
      </LegalSection>
      <LegalSection title="Country pages">
        <p>
          Links between the homepage, country pages, city pages, the About page, this policy, and the disclaimer stay
          on GoldPriceTodays.com. Opening a page does not send a profile of you to a gold dealer.
        </p>
      </LegalSection>
      <LegalSection title="Children">
        <p>
          The site is written for a general audience that wants gold-price information. It is not directed at
          children, and it does not ask children to provide personal information.
        </p>
      </LegalSection>
      <LegalSection title="Changes">
        <p>
          If the way the site handles information changes, this page will be updated and the date at the top will
          change. Continued use of the site after that update means you are reading the current policy.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
