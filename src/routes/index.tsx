import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Instagram, Linkedin, Mail, Menu, Music2, X } from "lucide-react";
import { useState } from "react";

import hero from "@/assets/signal/hero.jpg";
import logo from "@/assets/signal/logo.png";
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

  const closeMenu = () => setMenuOpen(false);
  return (
    <main id="top">
      <header className="site-header">
        <Brand light />
        <nav className={menuOpen ? "nav-open" : ""} aria-label="Primary navigation">
          <a href="#top" onClick={closeMenu}>Home</a><a href="#about" onClick={closeMenu}>About</a><a href="#faq" onClick={closeMenu}>FAQs</a><a href="#contact" onClick={closeMenu}>Contact</a>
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

      <section id="about" className="about-page section-pad">
        <div className="about-intro">
          <p>About Us</p>
          <h2>Signal Connect Africa:<br />Empowering Innovators &amp;<br />Creators</h2>
        </div>
        <div className="about-card-grid">
          <article className="about-card about-card-tall"><h3>OUR MISSION</h3><p>To connect, educate, and elevate Africa’s digital and tech creators by providing the tools, knowledge, and platforms they need to thrive, while driving creative innovation, brand partnerships, and professional growth in the continent’s tech space.</p></article>
          <article className="about-card about-card-tall"><h3>OUR VISION</h3><p>To cultivate a digital and tech empowered Africa, where individuals, creators, businesses, and brands seamlessly collaborate to drive global narratives, economic inclusion, and cultural influence, positioning African digital and tech talent at the forefront of the global creative economy.</p></article>
          <div className="about-card-stack">
            <article className="about-card"><h3>EMCON2025</h3><p>Bridging Africa's digital gap! We're arming youth and communities with essential tech skills to thrive in the digital age.</p></article>
            <article className="about-card"><h3>SIGNAL DESK</h3><p>Signal Desk is your all-in-one digital command center, streamlining your professional life. It is a powerful, intuitive platform designed to simplify and supercharge your professional life.</p></article>
          </div>
        </div>
        <div id="story" className="our-story">
          <p className="about-label">About Us</p><h2>Our Story</h2>
          <div className="story-panel"><span aria-hidden="true">“</span><div>
            <p>Signal Connect Africa was created because we saw something we could not ignore. In communities across the continent, there were people with real ability, real drive, and real potential, being held back by one thing: a lack of access. Not a lack of talent. Not a lack of ambition. Just access.</p>
            <p>We saw students who wanted to learn but had nothing to learn with. We saw adults who had quietly accepted that their chance at education had passed. We saw families making impossible choices. And we felt a responsibility to do something about it.</p>
            <p>What began as a conversation between people who cared deeply about this problem grew into something far greater. Signal Connect Africa is now an educational organisation working across underserved communities to bridge the gap between where people are and where they deserve to be. Through learning programmes, community outreach, scholarships, skills development, and strategic partnerships, we work every day to ensure that more people have access to the education and support they need to build better lives.</p>
            <p>This work is not about us. It never has been. It is about the people in the communities we serve, the ones who have been overlooked for too long, and the ones who simply need someone to show up for them.</p>
            <p>Our mission is to educate, elevate, and empower. Our vision is a world where access to knowledge and opportunity is not determined by circumstance, but is a foundation that every person, regardless of where they come from, can build on.</p>
          </div></div>
        </div>
      </section>

      <section className="chronicles section-pad">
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

      <section id="faq" className="faq-page section-pad">
        <header className="faq-heading"><p>FAQ</p><h2>Got Questions?</h2><span>If you have any more questions, please message <a href="mailto:signalconnectafricaofficial@gmail.com">signalconnectafricaofficial@gmail.com</a>. Our team will respond promptly to you.</span></header>
        <div className="faq-page-list">
          {[
            ["What is Signal Connect Africa?", "Signal Connect Africa is an educational organisation dedicated to ensuring that individuals in underserved communities across Africa have access to the knowledge, resources, and opportunities they need to grow. We work with communities, schools, partner organisations, and institutions to bridge the gap between those who have access to quality education and those who do not. Through learning programmes, skills development, community outreach, and strategic partnerships, we address the barriers that prevent people from reaching their full potential."],
            ["Tell me about EMCON2026.", "EMCON 2026 is our flagship education support programme dedicated to closing the learning and access gap in underserved communities. We go directly into the communities that are hardest to reach, identify individuals who lack the basic means to continue their education, and provide them with scholarships and essential learning materials based on their specific needs. Our goal is to reach 2,500 learners across 5 countries and ensure that no one is left behind simply because of where they were born or what surrounds them."],
            ["What’s Signal Desk?", "Signal Desk is your all-in-one digital command center, streamlining your professional life. It is a powerful, intuitive platform designed to simplify and supercharge your professional life. It helps you whether you’re managing projects, collaborating with teams, tracking tasks, or holding virtual meetings. It’s a space where ideas turn into action, and where worldwide innovators can work smarter, faster, and more connected than ever before."],
            ["How can I get involved?", "You can support our programmes through donations, volunteer your skills, partner with us as an organisation, or simply follow our work and share it with people who care. Every form of involvement makes a difference."],
            ["Who can benefit from your programs?", "Anyone in an underserved community who lacks access to quality education, learning materials, or skills development opportunities. Whether you are a student struggling to stay in school, an adult learner who never got the chance to complete your education, or a community leader looking for resources to support those around you, our programmes are designed to meet people where they are and respond to what they actually need."],
            ["Do you only work in certain parts of Africa?", "Not at all. While some of our programmes begin in specific regions, our goal is to reach underserved communities across the entire continent. We believe that access to education and learning support should never be determined by where a person lives."],
            ["Are your services free?", "Yes, all of our community programmes and educational support initiatives are currently free to beneficiaries. If we ever introduce a fee-based offering, it will be heavily subsidised or sponsor-funded to ensure that cost is never a barrier to access."],
            ["How do you decide what programs to create?", "We listen. We speak directly with communities, ask about their challenges, and identify where we can make the most meaningful difference. Our programmes are not built on assumptions. They are built on what people actually tell us they need."],
            ["Can I partner or volunteer with you?", "Absolutely. We welcome partnerships, collaborations, and volunteers who share our commitment to educational access and community development. Whether you bring skills, resources, or simply the desire to help, there is a place for you in this work."],
          ].map(([q,a], i) => <article key={q}><span>{String(i + 1).padStart(2, "0")}</span><div><h3>{q}</h3><p>{a}</p>{i === 1 && <a href="mailto:signalconnectafricaofficial@gmail.com">You can request more info here.</a>}{i === 2 && <><a href="mailto:signalconnectafricaofficial@gmail.com">Need more details? Request them here.</a><a href="https://screenapp.io/app/#/shared/QRpeo4tvGE">Watch explainer Video</a></>}{i === 3 && <a href={connectUrl}>Start here.</a>}</div></article>)}
        </div>
      </section>

      <section id="contact" className="contact-page">
        <div className="contact-hero"><img src={children} alt="Children in an African community" /><div><h2>We would love<br />to hear from you</h2><p>Got a question, idea, or partnership proposal, or just want to say hello? We’re all ears.</p></div></div>
        <div className="contact-form">
          <form action={connectUrl} method="get" target="_blank">
            <label>Full Name of Individual or Business *<input name="name" required autoComplete="name" /></label>
            <label>Email *<input name="email" type="email" required autoComplete="email" /></label>
            <label>What would you like to discuss? *<textarea name="message" rows={6} required /></label>
            <button type="submit">Send message <ArrowRight size={18} /></button>
          </form>
        </div>
      </section>

      <section className="follow">
        <img src={lagos} alt="Lagos city skyline" /><div><Brand light /><h2>Opportunity doesn’t wait.<br />Neither should you.</h2><p>Follow us and be the first to hear about programs, events, and success stories from across the continent.</p><div className="social-links"><a href="mailto:signalconnectafricaofficial@gmail.com" aria-label="Email Signal Connect Africa"><Mail /></a><a href="https://www.instagram.com/signalconnect_africa?igsh=Mzhtamtpamdrbmhp" aria-label="Follow Signal Connect Africa on Instagram"><Instagram /></a><a href="https://www.tiktok.com/@signalconnectafrica?_t=ZM-8wMIab3Cwo3&_r=1" aria-label="Follow Signal Connect Africa on TikTok"><Music2 /></a><a href="https://www.linkedin.com/company/signal-connect-africa/" aria-label="Follow Signal Connect Africa on LinkedIn"><Linkedin /></a></div></div>
      </section>

      <footer>
        <img src={digitalNetwork} alt="Abstract connected digital network" /><div className="footer-inner"><Brand light /><p>Connecting Africa’s potential<br />with opportunity.</p><div className="footer-links"><a href="#top">Home</a><a href="#about">About</a><a href="#faq">FAQs</a><a href="#contact">Contact</a><a href="mailto:signalconnectafricaofficial@gmail.com">Email us</a></div><small>© 2026 Signal Connect Africa. All rights reserved.</small></div>
      </footer>
    </main>
  );
}