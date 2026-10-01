import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import hero from "@/assets/signal/hero.jpg";
import { SiteFooter, SiteHeader } from "@/components/signal-site";

const connectUrl = "https://signalconnectafrica.fillout.com/t/cPrfJq3RAqus";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Signal Connect Africa | Education, Access & Opportunity" },
      { name: "description", content: "Change lives and make learning, resources, and skills accessible for all." },
      { property: "og:title", content: "Signal Connect Africa | Education, Access & Opportunity" },
      { property: "og:description", content: "Change lives and make learning, resources, and skills accessible for all." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main className="home-page">
      <SiteHeader home />
      <section className="hero">
        <img src={hero} alt="Abstract cobalt glass folds" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">Education · Access · Opportunity</p>
          <h1>Bridging the Gap Between<br />Potential and Opportunity</h1>
          <p className="hero-copy">Change lives and make learning, resources and skills accessible for all.</p>
          <a className="text-link light-link" href={connectUrl}>Connect now <ArrowRight /></a>
        </div>
      </section>
      <section className="manifesto" aria-label="Our belief">
        <p>Education</p><p>empowers</p><p>every life.</p>
      </section>
      <section className="home-next">
        <p className="eyebrow">Signal Connect Africa</p>
        <h2>Potential is everywhere.<br />Opportunity should be too.</h2>
        <Link className="text-link" to="/about">Get to know us <ArrowRight /></Link>
      </section>
      <SiteFooter />
    </main>
  );
}