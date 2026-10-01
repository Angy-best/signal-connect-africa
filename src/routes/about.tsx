import { createFileRoute } from "@tanstack/react-router";

import digitalNetwork from "@/assets/signal/digital-network.jpg";
import { SiteFooter, SiteHeader } from "@/components/signal-site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Signal Connect Africa | Our Mission & Story" },
      { name: "description", content: "Learn about Signal Connect Africa, our mission, vision, programmes, and the story behind our work." },
      { property: "og:title", content: "About Signal Connect Africa | Our Mission & Story" },
      { property: "og:description", content: "Learn about our mission, vision, programmes, and story." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="inner-page about-route">
      <SiteHeader />
      <section className="about-page section-pad">
        <div className="about-intro">
          <p>About Us</p>
          <h1>Signal Connect Africa:<br />Empowering Innovators &amp; Creators</h1>
        </div>
        <div className="about-card-grid">
          <article className="about-card about-card-tall" style={{ backgroundImage: `linear-gradient(180deg, color-mix(in oklab, var(--ink) 65%, transparent), color-mix(in oklab, var(--cobalt) 40%, transparent)), url(${digitalNetwork})` }}>
            <h2>OUR MISSION</h2>
            <p>To connect, educate, and elevate Africa’s digital and tech creators by providing the tools, knowledge, and platforms they need to thrive, while driving creative innovation, brand partnerships, and professional growth in the continent’s tech space.</p>
          </article>
          <article className="about-card about-card-tall" style={{ backgroundImage: `linear-gradient(180deg, color-mix(in oklab, var(--ink) 65%, transparent), color-mix(in oklab, var(--cobalt) 40%, transparent)), url(${digitalNetwork})` }}>
            <h2>OUR VISION</h2>
            <p>To cultivate a digital and tech empowered Africa, where individuals, creators, businesses, and brands seamlessly collaborate to drive global narratives, economic inclusion, and cultural influence, positioning African digital and tech talent at the forefront of the global creative economy.</p>
          </article>
          <div className="about-card-stack">
            <article className="about-card" style={{ backgroundImage: `linear-gradient(180deg, color-mix(in oklab, var(--ink) 65%, transparent), color-mix(in oklab, var(--cobalt) 40%, transparent)), url(${digitalNetwork})` }}>
              <h2>EMCON2025</h2>
              <p>Bridging Africa's digital gap! We're arming youth and communities with essential tech skills to thrive in the digital age.</p>
            </article>
            <article className="about-card" style={{ backgroundImage: `linear-gradient(180deg, color-mix(in oklab, var(--ink) 65%, transparent), color-mix(in oklab, var(--cobalt) 40%, transparent)), url(${digitalNetwork})` }}>
              <h2>SIGNAL DESK</h2>
              <p>Signal Desk is your all-in-one digital command center, streamlining your professional life. It is a powerful, intuitive platform designed to simplify and supercharge your professional life.</p>
            </article>
          </div>
        </div>
        <div className="our-story">
          <p className="about-label">About Us</p>
          <h2>Our Story</h2>
          <div className="story-panel"><span aria-hidden="true">“</span><div>
            <p>Signal Connect Africa was created because we saw something we could not ignore. In communities across the continent, there were people with real ability, real drive, and real potential, being held back by one thing: a lack of access. Not a lack of talent. Not a lack of ambition. Just access.</p>
            <p>We saw students who wanted to learn but had nothing to learn with. We saw adults who had quietly accepted that their chance at education had passed. We saw families making impossible choices. And we felt a responsibility to do something about it.</p>
            <p>What began as a conversation between people who cared deeply about this problem grew into something far greater. Signal Connect Africa is now an educational organisation working across underserved communities to bridge the gap between where people are and where they deserve to be. Through learning programmes, community outreach, scholarships, skills development, and strategic partnerships, we work every day to ensure that more people have access to the education and support they need to build better lives.</p>
            <p>This work is not about us. It never has been. It is about the people in the communities we serve, the ones who have been overlooked for too long, and the ones who simply need someone to show up for them.</p>
            <p>Our mission is to educate, elevate, and empower. Our vision is a world where access to knowledge and opportunity is not determined by circumstance, but is a foundation that every person, regardless of where they come from, can build on.</p>
          </div></div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}