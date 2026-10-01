import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import children from "@/assets/signal/children.jpg";
import { SiteFooter, SiteHeader } from "@/components/signal-site";

const connectUrl = "https://signalconnectafrica.fillout.com/t/cPrfJq3RAqus";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Signal Connect Africa" },
      { name: "description", content: "Contact Signal Connect Africa with a question, idea, or partnership proposal." },
      { property: "og:title", content: "Contact Signal Connect Africa" },
      { property: "og:description", content: "We would love to hear from you. Get in touch with Signal Connect Africa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main className="inner-page contact-route">
      <SiteHeader />
      <section className="contact-page">
        <div className="contact-hero">
          <img src={children} alt="Children in an African community" />
          <div><h1>We would love<br />to hear from you</h1><p>Got a question, idea, or partnership proposal, or just want to say hello? We’re all ears.</p></div>
        </div>
        <div className="contact-form">
          <form action={connectUrl} method="get" target="_blank">
            <label>Full Name of Individual or Business *<input name="name" required autoComplete="name" /></label>
            <label>Email *<input name="email" type="email" required autoComplete="email" /></label>
            <label>What would you like to discuss? *<textarea name="message" rows={6} required /></label>
            <button type="submit">Send message <ArrowRight size={18} /></button>
          </form>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}