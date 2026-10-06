import { createFileRoute } from "@tanstack/react-router";

import digitalNetwork from "@/assets/signal/digital-network.jpg";
import learning from "@/assets/signal/learning.jpg";
import communityEvent from "@/assets/signal/community-event.jpg";
import signalDesk from "@/assets/signal/signal-desk.jpg";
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
      <section className="about-page">
        <div className="about-hero section-pad">
          <div className="about-intro">
            <p className="eyebrow">About Signal Connect Africa</p>
            <h1>Where potential<br />meets <em>possibility.</em></h1>
            <p className="about-lede">We connect people and communities across Africa with the education, tools, and support they need to learn, build, and thrive.</p>
          </div>
          <figure className="about-hero-image"><img src={learning} alt="People learning together through digital technology" /><figcaption>Education · Access · Opportunity</figcaption></figure>
        </div>
        <div className="about-pillars section-pad">
          <div className="section-kicker light-kicker"><span>01</span> What guides us</div>
          <div className="about-card-grid">
          <article className="about-card about-card-mission">
            <span>01</span><h2>Our Mission</h2>
            <p>To connect, educate, and elevate Africa’s digital and tech creators by providing the tools, knowledge, and platforms they need to thrive, while driving creative innovation, brand partnerships, and professional growth in the continent’s tech space.</p>
          </article>
          <article className="about-card about-card-vision">
            <span>02</span><h2>Our Vision</h2>
            <p>To cultivate a digital and tech empowered Africa, where individuals, creators, businesses, and brands seamlessly collaborate to drive global narratives, economic inclusion, and cultural influence, positioning African digital and tech talent at the forefront of the global creative economy.</p>
          </article>
          </div>
        </div>
        <div className="about-programmes section-pad">
          <div className="about-programmes-heading"><div className="section-kicker"><span>02</span> Ideas in action</div><h2>Built to move people forward.</h2></div>
          <div className="about-programme-grid">
            <article className="about-programme"><img src={communityEvent} alt="Community members at a Signal Connect Africa event" /><div><span>Community initiative</span><h3>EMCON2025</h3>
              <p>Bridging Africa's digital gap! We're arming youth and communities with essential tech skills to thrive in the digital age.</p>
            </div></article>
            <article className="about-programme"><img src={signalDesk} alt="Signal Desk digital workspace" /><div><span>Digital platform</span><h3>Signal Desk</h3>
              <p>Signal Desk is your all-in-one digital command center, streamlining your professional life. It is a powerful, intuitive platform designed to simplify and supercharge your professional life.</p>
            </div></article>
          </div>
        </div>
        <div className="our-story section-pad">
          <div className="our-story-heading"><div className="section-kicker light-kicker"><span>03</span> Our story</div><h2>Access changes<br /><em>everything.</em></h2></div>
          <div className="story-panel"><div className="story-mark" aria-hidden="true">“</div><div>
            <p>Signal Connect Africa was created because we saw something we could not ignore. In communities across the continent, there were people with real ability, real drive, and real potential, being held back by one thing: a lack of access. Not a lack of talent. Not a lack of ambition. Just access.</p>
            <p>We saw students who wanted to learn but had nothing to learn with. We saw adults who had quietly accepted that their chance at education had passed. We saw families making impossible choices. And we felt a responsibility to do something about it.</p>
            <p>What began as a conversation between people who cared deeply about this problem grew into something far greater. Signal Connect Africa is now an educational organisation working across underserved communities to bridge the gap between where people are and where they deserve to be. Through learning programmes, community outreach, scholarships, skills development, and strategic partnerships, we work every day to ensure that more people have access to the education and support they need to build better lives.</p>
            <p>This work is not about us. It never has been. It is about the people in the communities we serve, the ones who have been overlooked for too long, and the ones who simply need someone to show up for them.</p>
            <p>Our mission is to educate, elevate, and empower. Our vision is a world where access to knowledge and opportunity is not determined by circumstance, but is a foundation that every person, regardless of where they come from, can build on.</p>
          </div></div>
        </div>
        <div className="about-close"><img src={digitalNetwork} alt="An abstract connected digital network" /><p>Educate. Elevate.<br /><em>Empower.</em></p></div>
      </section>
      <SiteFooter />
    </main>
  );
}