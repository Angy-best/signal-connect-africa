import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import hero from "@/assets/signal/hero.jpg";
import victoria from "@/assets/signal/victoria.jpg";
import children from "@/assets/signal/children.jpg";
import signalDesk from "@/assets/signal/signal-desk.jpg";
import emconStage from "@/assets/signal/emcon-stage.jpg";
import idea from "@/assets/signal/idea.jpg";
import learning from "@/assets/signal/learning.jpg";
import conference from "@/assets/signal/conference.jpg";
import community from "@/assets/signal/community.jpg";
import volunteers from "@/assets/signal/volunteers.jpg";
import students from "@/assets/signal/students.jpg";
import digitalLearning from "@/assets/signal/digital-learning.jpg";
import lagos from "@/assets/signal/lagos.jpg";
import { Instagram, Linkedin, Mail, Music2 } from "lucide-react";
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
      <section className="chronicles section-pad">
        <div className="section-kicker light-kicker"><span>01</span> Creator chronicles</div>
        <div className="story-grid">
          <article className="story-feature"><img src={victoria} alt="Victoria in conversation" /><div><time>26—10—2024</time><h3>Victoria’s Story</h3><p>Victoria had the desire to learn but not the means. We sponsored her through school and made sure she had what she needed to keep going.</p><p>Today she holds a BSc in Finance, multiple financial certifications, and is heading into her Master’s in Financial Management.</p></div></article>
          <article className="story-card"><img src={children} alt="Children in an African community" /><time>03—2026 / 07—2026</time><h3>EMCON2026</h3><p>An empowerment and training initiative equipping youth and underserved communities with essential skills for the future.</p></article>
          <article className="story-card"><img src={signalDesk} alt="Signal Desk welcome screen" /><time>05—02—2025</time><h3>Signal Desk</h3><p>A comprehensive digital workspace designed to centralize essential tools for modern professionals in one seamless platform.</p></article>
        </div>
      </section>
      <section className="insight-banner">
        <img src={emconStage} alt="Empowering creators conference stage" />
        <div><p>Insights</p><h2>Fueling your<br />ambition.</h2><a href={connectUrl}>Join us <ArrowRight /></a></div>
      </section>
      <section className="work section-pad">
        <div className="section-kicker"><span>02</span> What we do</div>
        <div className="work-heading"><h2>Learning that reaches<br />where it matters.</h2><p>We pair practical education with direct support, meeting people where they are and walking beside them as they grow.</p></div>
        <div className="services">
          {[
            ["01", "Education and Training", "We design and deliver practical learning programmes and skills development initiatives that equip individuals in underserved communities with the knowledge they need to grow and build sustainable futures."],
            ["02", "Learning Support", "We connect learners in need with the financial assistance and educational materials that allow them to access, remain in, and benefit from quality education."],
            ["03", "Community Outreach", "We go directly into underserved communities to identify, support, and walk alongside the individuals who need us most, ensuring that no one is left behind simply because they are hard to reach."],
          ].map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
      </section>
      <section className="values">
        <div className="values-image"><img src={idea} alt="Illuminated light bulb" /></div>
        <div className="values-list">
          {[["Empowerment", "We provide underserved communities with education and resources to grow."], ["Community", "Building networks of learners and organisations closing the education gap."], ["Impact", "Delivering programmes that create real change in people’s lives."], ["Access", "Ensuring quality education reaches everyone, regardless of circumstance."]].map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
      </section>
      <section className="impact section-pad">
        <div className="impact-photo"><img src={learning} alt="A collaborative digital learning session" /><span>Our impact</span></div>
        <div className="impact-copy"><div className="section-kicker"><span>03</span> Transforming African educational ecosystems</div><h2>Change begins<br />with access.</h2><p>We create the connection between people with potential and the knowledge, support, and community that turns possibility into lasting progress.</p><a className="text-link" href={connectUrl}>Connect with us <ArrowRight /></a></div>
      </section>
      <section className="goals">
        <img src={conference} alt="A packed African technology conference" />
        <div className="goals-overlay section-pad"><div className="section-kicker light-kicker"><span>04</span> Our goals</div><h2>Connect.<br />Grow. Teach.<br />Empower.</h2></div>
      </section>
      <section className="goal-list section-pad">
        {[
          ["Connect", "To bring people together by linking learners, communities, and organisations to the education, resources, and opportunities they deserve."],
          ["Grow", "To nurture potential in underserved communities through practical knowledge, skills development, and consistent learning support."],
          ["Teach", "To deliver accessible, relevant, and practical education to those who have been historically left without it."],
          ["Empower", "To provide individuals with the tools, resources, and support they need to build knowledge, confidence, and better futures."],
        ].map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p><a href={connectUrl}>Start now <ArrowRight /></a></article>)}
      </section>
      <section className="photo-strip" aria-label="Learning and community"><img src={community} alt="Community volunteers" /><img src={volunteers} alt="Friends and volunteers together" /><img src={students} alt="Children learning together" /><img src={digitalLearning} alt="Students using a laptop" /></section>
      <section className="follow">
        <img src={lagos} alt="Lagos city skyline" />
        <div>
          <p className="eyebrow">Stay connected</p>
          <h2>Opportunity doesn’t wait.<br />Neither should you.</h2>
          <p>Follow us and be the first to hear about programs, events, and success stories from across the continent.</p>
          <div className="social-links">
            <a href="mailto:signalconnectafricaofficial@gmail.com" aria-label="Email Signal Connect Africa"><Mail /></a>
            <a href="https://www.instagram.com/signalconnect_africa?igsh=Mzhtamtpamdrbmhp" aria-label="Follow Signal Connect Africa on Instagram"><Instagram /></a>
            <a href="https://www.tiktok.com/@signalconnectafrica?_t=ZM-8wMIab3Cwo3&_r=1" aria-label="Follow Signal Connect Africa on TikTok"><Music2 /></a>
            <a href="https://www.linkedin.com/company/signal-connect-africa/" aria-label="Follow Signal Connect Africa on LinkedIn"><Linkedin /></a>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}