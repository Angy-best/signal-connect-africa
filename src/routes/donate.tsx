import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, HeartHandshake } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { RecommendationSection } from "@/components/recommendation";
import { SiteFooter, SiteHeader } from "@/components/signal-site";

const donationUrl = "https://flutterwave.com/donate/inuxzvifpsy9";

const bankDetails: { title: string; entries: Array<[string, string]> }[] = [
  {
    title: "NGN account details",
    entries: [
      ["Account holder name", "Signal Connect Africa LTD"],
      ["Account number", "9786109658"],
      ["Bank name", "Flutterwave MFB"],
    ],
  },
  {
    title: "USD account details",
    entries: [
      ["Account holder name", "Signal Connect Africa LTD"],
      ["Account number", "397685239196"],
      ["Routing number", "021214891"],
      ["Bank name", "CROSS RIVER BANK"],
      ["Bank address", "2115 Linwood Ave, Fort Lee, NJ 07024, United States"],
      ["Swift code for international wire", "CSRVUS33COS"],
    ],
  },
];

const wallets: Array<[string, string]> = [
  ["USDT wallet address (TRC20)", "TAg9YoWFb4yf6srN5v4uCSc9eGHU1qs9fy"],
  ["BTC wallet address", "19J3oWpgC48JfKUWNSRnhBqNrvTKDUE98B"],
];

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Donate | Signal Connect Africa" },
      { name: "description", content: "Support digital skills training, learning resources, community workshops, and opportunity across Africa." },
      { property: "og:title", content: "Donate | Signal Connect Africa" },
      { property: "og:description", content: "Help expand digital opportunities across Africa through a contribution to Signal Connect Africa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DonatePage,
});

function DonatePage() {
  const [needs, setNeeds] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [recommendationError, setRecommendationError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedField, setCopiedField] = useState("");
  const [copyError, setCopyError] = useState("");

  const copyValue = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setCopyError("");
    } catch {
      setCopiedField("");
      setCopyError(`Could not copy ${label}. Please select and copy it manually.`);
    }
  };

  const submitNeeds = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setRecommendation("");
    setRecommendationError("");
    try {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ needs: needs.trim() }),
      });
      const result = (await response.json()) as { text: string | null; error: string | null };
      if (result.error) {
        setRecommendationError(result.error);
      } else if (result.text) {
        setRecommendation(result.text);
      }
    } catch {
      setRecommendationError("Recommendations could not be generated right now. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="inner-page donate-route">
      <SiteHeader />
      <section className="donate-intro">
        <div className="donate-intro-inner">
          <p className="donate-kicker"><HeartHandshake size={18} /> Give opportunity room to grow</p>
          <h1>Donate to Signal Connect Africa and help expand digital opportunities across Africa.</h1>
          <p className="donate-intro-copy">Your donation helps us:</p>
          <ul className="donate-impact-list">
            <li>Sponsor skills training for young and old people</li>
            <li>Provide learning resources and practical tools</li>
            <li>Support entrepreneurs with digital and business skills</li>
            <li>Fund community workshops, events, and mentorship</li>
            <li>Expand programs to underserved communities across Africa</li>
          </ul>
          <p className="donate-closing">Every contribution helps someone learn, build, and create new opportunities.</p>
          <Button asChild size="lg" className="donate-primary-button">
            <a href={donationUrl} target="_blank" rel="noreferrer">Donate <HeartHandshake aria-hidden="true" /></a>
          </Button>
        </div>
      </section>

      <section className="donation-details section-pad" aria-labelledby="donation-details-heading">
        <div className="donation-section-heading">
          <p className="donate-kicker">Other ways to donate</p>
          <h2 id="donation-details-heading">Choose the way that works for you.</h2>
          <p>Copy any detail below when you’re ready to make a transfer.</p>
        </div>
        <div className="donation-account-grid">
          {bankDetails.map((account) => (
            <article className="donation-account" key={account.title}>
              <h3>{account.title}</h3>
              <dl>
                {account.entries.map(([label, value]) => (
                  <CopyableDetail key={`${account.title}-${label}`} label={label} value={value} copied={copiedField === `${account.title}-${label}`} onCopy={() => copyValue(`${account.title}-${label}`, value)} />
                ))}
              </dl>
            </article>
          ))}
        </div>
        <article className="donation-wallets">
          <h3>Digital wallets</h3>
          <dl>
            {wallets.map(([label, value]) => (
              <CopyableDetail key={label} label={label} value={value} copied={copiedField === label} onCopy={() => copyValue(label, value)} />
            ))}
          </dl>
        </article>
        <p className="copy-feedback" aria-live="polite">{copyError || (copiedField ? "Copied to clipboard." : "")}</p>
      </section>

      <section className="recommendation-section section-pad" aria-labelledby="recommendation-heading">
        <div className="recommendation-layout">
          <div className="recommendation-copy">
            <p className="donate-kicker">Find your next step</p>
            <h2 id="recommendation-heading">Tell us what you’re looking for.</h2>
            <p>Get a recommendation for a Signal Connect Africa programme, support option, or next step that fits your needs.</p>
          </div>
          <form className="recommendation-form" onSubmit={submitNeeds}>
            <label htmlFor="visitor-needs">What would you like help with?</label>
            <textarea id="visitor-needs" value={needs} onChange={(event) => setNeeds(event.target.value)} minLength={8} maxLength={1200} required rows={5} placeholder="For example: I’m looking for digital skills training for young people in my community." />
            <div className="recommendation-form-footer">
              <span>Your message is used to create a recommendation and isn’t saved here.</span>
              <Button type="submit" disabled={isLoading || needs.trim().length < 8}>
                {isLoading ? <><LoaderCircle className="recommendation-spinner" aria-hidden="true" /> Finding a fit…</> : <>Get a recommendation <Send aria-hidden="true" /> </>}
              </Button>
            </div>
            {recommendationError && <p className="recommendation-error" role="alert">{recommendationError}</p>}
            {recommendation && <div className="recommendation-result" aria-live="polite"><h3>Your next step</h3><p>{recommendation}</p></div>}
          </form>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

function CopyableDetail({ label, value, copied, onCopy }: { label: string; value: string; copied: boolean; onCopy: () => void }) {
  return (
    <div className="donation-detail-row">
      <dt>{label}</dt>
      <dd>{value}</dd>
      <Button type="button" variant="outline" size="icon" className="copy-detail-button" aria-label={copied ? `${label} copied` : `Copy ${label}`} title={copied ? "Copied" : `Copy ${label}`} onClick={onCopy}>
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      </Button>
    </div>
  );
}