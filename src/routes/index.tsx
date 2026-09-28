import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Linkedin, Menu, X } from "lucide-react";
import { useState } from "react";

import hero from "@/assets/signal/hero.jpg";
import portrait from "@/assets/signal/portrait.jpg";
import logo from "@/assets/signal/logo.png";
import communityEvent from "@/assets/signal/community-event.jpg";
import emconStage from "@/assets/signal/emcon-stage.jpg";
import victoria from "@/assets/signal/victoria.jpg";
import children from "@/assets/signal/children.jpg";
import signalDesk from "@/assets/signal/signal-desk.jpg";
import idea from "@/assets/signal/idea.jpg";
import learning from "@/assets/signal/learning.jpg";
import conference from "@/assets/signal/conference.jpg";
import community from "@/assets/signal/community.jpg";
import volunteers from "@/assets/signal/volunteers.jpg";
import students from "@/assets/signal/students.jpg";
import digitalLearning from "@/assets/signal/digital-learning.jpg";
import lagos from "@/assets/signal/lagos.jpg";
import digitalNetwork from "@/assets/signal/digital-network.jpg";

const connectUrl = "https://signalconnectafrica.fillout.com/t/cPrfJq3RAqus";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Signal Connect Africa | Education, Access & Opportunity" },
      { name: "description", content: "Connecting learners and underserved communities across Africa with education, practical skills, resources, and opportunity." },
      { property: "og:title", content: "Signal Connect Africa" },
      { property: "og:description", content: "Bridging the gap between potential and opportunity across Africa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Brand({ light = false }: { light?: boolean }) {
  return <a href="#top" className={`brand ${light ? "brand-light" : ""}`} aria-label="Signal Connect Africa home"><img src={logo} alt="" /><span>SIGNAL CONNECT<br />AFRICA LTD</span></a>;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const closeMenu = () => setMenuOpen(false);
  return (
    <main id="top">
      <header className="site-header">
        <Brand light />
        <nav className={menuOpen ? "nav-open" : ""} aria-label="Primary navigation">
          <a href="#about" onClick={closeMenu}>About</a><a href="#work" onClick={closeMenu}>Our work</a><a href="#impact" onClick={closeMenu}>Impact</a><a href="#faq" onClick={closeMenu}>FAQ</a>
          <a className="nav-cta" href={connectUrl}>Connect <ArrowRight size={16} /></a>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="hero">
        <img src={hero} alt="Abstract cobalt glass folds" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">Education · Access · Opportunity</p>
          <h1>Bridging the Gap Between<br />Potential and Opportunity</h1>
          <p className="hero-copy">Change lives and make learning, resources and skills accessible for all.</p>
          <a className="text-link light-link" href={connectUrl}>Connect now <ArrowRight /></a>
        </div>
        <a className="scroll-cue" href="#about"><span>Explore</span><ArrowDown /></a>
      </section>

      <section className="manifesto">
        <p>Education</p><p>empowers</p><p>every life.</p>
      </section>

      <section id="about" className="about section-pad">
        <div className="section-kicker"><span>01</span> About us</div>
        <div className="about-grid">
          <div className="about-images"><img className="about-main" src={portrait} alt="Portrait of a young African man" /><img className="about-small" src={communityEvent} alt="Signal Connect Africa community gathering" /></div>
          <div className="about-copy">
            <h2>Potential is everywhere.<br />Opportunity is not.</h2>
            <p>Signal Connect Africa is an educational platform dedicated to connecting people, sparking conversations, and driving real change across Africa. We bring together individuals, communities, and organizations, giving them the tools, knowledge, and networks to make a difference.</p>
            <p>We work with communities, schools, partner organisations, and institutions to bridge the gap between those who have access to quality education and those who do not. Through learning programmes, skills development, community outreach, and strategic partnerships, we address the barriers that prevent people from reaching their full potential.</p>
            <a className="text-link" href="#story">Read more about our story <ArrowRight /></a>
          </div>
        </div>
      </section>

      <section id="story" className="chronicles section-pad">
        <div className="section-kicker light-kicker"><span>02</span> Creator chronicles</div>
        <div className="story-grid">
          <article className="story-feature"><img src={victoria} alt="Victoria in conversation" /><div><time>26—10—2024</time><h3>Victoria’s Story</h3><p>Victoria had the desire to learn but not the means. We sponsored her through school and made sure she had what she needed to keep going.</p><p>Today she holds a BSc in Finance, multiple financial certifications, and is heading into her Master’s in Financial Management.</p></div></article>
          <article className="story-card"><img src={children} alt="Children in an African community" /><time>03—2026 / 07—2026</time><h3>EMCON2026</h3><p>An empowerment and training initiative equipping youth and underserved communities with essential skills for the future.</p></article>
          <article className="story-card"><img src={signalDesk} alt="Signal Desk welcome screen" /><time>05—02—2025</time><h3>Signal Desk</h3><p>A comprehensive digital workspace designed to centralize essential tools for modern professionals in one seamless platform.</p></article>
        </div>
      </section>

      <section className="insight-banner">
        <img src={emconStage} alt="Empowering creators conference stage" /><div><p>Insights</p><h2>Fueling your<br />ambition.</h2><a href={connectUrl}>Join us <ArrowRight /></a></div>
      </section>

      <section id="work" className="work section-pad">
        <div className="section-kicker"><span>03</span> What we do</div>
        <div className="work-heading"><h2>Learning that reaches<br />where it matters.</h2><p>We pair practical education with direct support, meeting people where they are and walking beside them as they grow.</p></div>
        <div className="services">
          {[
            ["01", "Education and Training", "We design and deliver practical learning programmes and skills development initiatives that equip individuals in underserved communities with the knowledge they need to grow and build sustainable futures."],
            ["02", "Learning Support", "We connect learners in need with the financial assistance and educational materials that allow them to access, remain in, and benefit from quality education."],
            ["03", "Community Outreach", "We go directly into underserved communities to identify, support, and walk alongside the individuals who need us most, ensuring that no one is left behind simply because they are hard to reach."],
          ].map(([n, title, copy]) => <article key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
      </section>

      <section className="values">
        <div className="values-image"><img src={idea} alt="Illuminated light bulb" /></div>
        <div className="values-list">
          {[["Empowerment", "We provide underserved communities with education and resources to grow."], ["Community", "Building networks of learners and organisations closing the education gap."], ["Impact", "Delivering programmes that create real change in people’s lives."], ["Access", "Ensuring quality education reaches everyone, regardless of circumstance."]].map(([t,c], i) => <article key={t}><span>0{i+1}</span><h3>{t}</h3><p>{c}</p></article>)}
        </div>
      </section>

      <section id="impact" className="impact section-pad">
        <div className="impact-photo"><img src={learning} alt="A collaborative digital learning session" /><span>Our impact</span></div>
        <div className="impact-copy"><div className="section-kicker"><span>04</span> Transforming African educational ecosystems</div><h2>Change begins<br />with access.</h2><p>We create the connection between people with potential and the knowledge, support, and community that turns possibility into lasting progress.</p><a className="text-link" href={connectUrl}>Connect with us <ArrowRight /></a></div>
      </section>

      <section className="goals">
        <img src={conference} alt="A packed African technology conference" />
        <div className="goals-overlay section-pad"><div className="section-kicker light-kicker"><span>05</span> Our goals</div><h2>Connect.<br />Grow. Teach.<br />Empower.</h2></div>
      </section>
      <section className="goal-list section-pad">
        {[
          ["Connect", "To bring people together by linking learners, communities, and organisations to the education, resources, and opportunities they deserve."],
          ["Grow", "To nurture potential in underserved communities through practical knowledge, skills development, and consistent learning support."],
          ["Teach", "To deliver accessible, relevant, and practical education to those who have been historically left without it."],
          ["Empower", "To provide individuals with the tools, resources, and support they need to build knowledge, confidence, and better futures."],
        ].map(([t,c], i) => <article key={t}><span>0{i+1}</span><h3>{t}</h3><p>{c}</p><a href={connectUrl}>Start now <ArrowRight /></a></article>)}
      </section>

      <section className="photo-strip"><img src={community} alt="Community volunteers" /><img src={volunteers} alt="Friends and volunteers together" /><img src={students} alt="Children learning together" /><img src={digitalLearning} alt="Students using a laptop" /></section>

      <section id="faq" className="faq section-pad">
        <div className="faq-title"><div className="section-kicker"><span>06</span> Got questions?</div><h2>FAQ</h2></div>
        <div className="faq-list">
          {[
            ["What is Signal Connect Africa?", "Signal Connect Africa is an educational organisation dedicated to ensuring that individuals in underserved communities across Africa have access to the knowledge, resources, and opportunities they need to grow."],
            ["Tell me about EMCON2026.", "EMCON 2026 is our flagship education support programme. We go into communities that are hardest to reach and provide scholarships and essential learning materials based on each learner’s needs. Our goal is to reach 2,500 learners across 5 countries."],
            ["What’s Signal Desk?", "Signal Desk is an all-in-one digital command center for managing projects, collaborating with teams, tracking tasks, and holding virtual meetings — a space where ideas turn into action."],
            ["How can I get involved?", "Support our programmes through donations, volunteer your skills, partner with us as an organisation, or follow our work and share it with people who care. Every form of involvement makes a difference."],
          ].map(([q,a], i) => <article className={openFaq === i ? "faq-open" : ""} key={q}><button onClick={() => setOpenFaq(openFaq === i ? -1 : i)}><span>0{i+1}</span><h3>{q}</h3><b>{openFaq === i ? "−" : "+"}</b></button><div className="faq-answer"><p>{a}</p>{i > 0 && <a href={i === 3 ? connectUrl : "mailto:hello@signalconnectafrica.com"}>Learn more <ArrowRight /></a>}</div></article>)}
        </div>
      </section>

      <section className="follow">
        <img src={lagos} alt="Lagos city skyline" /><div><Brand light /><h2>Opportunity doesn’t wait.<br />Neither should you.</h2><p>Follow us and be the first to hear about programs, events, and success stories from across the continent.</p><a href="https://www.linkedin.com/company/signal-connect-africa" aria-label="Follow Signal Connect Africa on LinkedIn"><Linkedin /></a></div>
      </section>

      <footer>
        <img src={digitalNetwork} alt="Abstract connected digital network" /><div className="footer-inner"><Brand light /><p>Connecting Africa’s potential<br />with opportunity.</p><div className="footer-links"><a href="#about">About</a><a href="#work">Our work</a><a href="#faq">FAQ</a><a href="mailto:hello@signalconnectafrica.com">Email us</a></div><small>© 2026 Signal Connect Africa. All rights reserved.</small></div>
      </footer>
    </main>
  );
}