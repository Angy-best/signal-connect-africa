import { createFileRoute } from "@tanstack/react-router";

import { SiteFooter, SiteHeader } from "@/components/signal-site";

const connectUrl = "https://signalconnectafrica.fillout.com/t/cPrfJq3RAqus";
const supportEmail = "mailto:signalconnectafricaofficial@gmail.com";

const questions = [
  ["What is Signal Connect Africa?", "Signal Connect Africa is an educational organisation dedicated to ensuring that individuals in underserved communities across Africa have access to the knowledge, resources, and opportunities they need to grow. We work with communities, schools, partner organisations, and institutions to bridge the gap between those who have access to quality education and those who do not. Through learning programmes, skills development, community outreach, and strategic partnerships, we address the barriers that prevent people from reaching their full potential."],
  ["Tell me about EMCON2026.", "EMCON 2026 is our flagship education support programme dedicated to closing the learning and access gap in underserved communities. We go directly into the communities that are hardest to reach, identify individuals who lack the basic means to continue their education, and provide them with scholarships and essential learning materials based on their specific needs. Our goal is to reach 2,500 learners across 5 countries and ensure that no one is left behind simply because of where they were born or what surrounds them."],
  ["What’s Signal Desk?", "Signal Desk is your all-in-one digital command center, streamlining your professional life. It is a powerful, intuitive platform designed to simplify and supercharge your professional life. It helps you whether you’re managing projects, collaborating with teams, tracking tasks, or holding virtual meetings. It’s a space where ideas turn into action, and where worldwide innovators can work smarter, faster, and more connected than ever before."],
  ["How can I get involved?", "You can support our programmes through donations, volunteer your skills, partner with us as an organisation, or simply follow our work and share it with people who care. Every form of involvement makes a difference."],
  ["Who can benefit from your programs?", "Anyone in an underserved community who lacks access to quality education, learning materials, or skills development opportunities. Whether you are a student struggling to stay in school, an adult learner who never got the chance to complete your education, or a community leader looking for resources to support those around you, our programmes are designed to meet people where they are and respond to what they actually need."],
  ["Do you only work in certain parts of Africa?", "Not at all. While some of our programmes begin in specific regions, our goal is to reach underserved communities across the entire continent. We believe that access to education and learning support should never be determined by where a person lives."],
  ["Are your services free?", "Yes, all of our community programmes and educational support initiatives are currently free to beneficiaries. If we ever introduce a fee-based offering, it will be heavily subsidised or sponsor-funded to ensure that cost is never a barrier to access."],
  ["How do you decide what programs to create?", "We listen. We speak directly with communities, ask about their challenges, and identify where we can make the most meaningful difference. Our programmes are not built on assumptions. They are built on what people actually tell us they need."],
  ["Can I partner or volunteer with you?", "Absolutely. We welcome partnerships, collaborations, and volunteers who share our commitment to educational access and community development. Whether you bring skills, resources, or simply the desire to help, there is a place for you in this work."],
];

export const Route = createFileRoute("/faqs")({
  head: () => ({
    meta: [
      { title: "FAQs | Signal Connect Africa" },
      { name: "description", content: "Answers about Signal Connect Africa, EMCON2026, Signal Desk, programmes, and ways to get involved." },
      { property: "og:title", content: "FAQs | Signal Connect Africa" },
      { property: "og:description", content: "Answers about our programmes, services, and how to get involved." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FaqsPage,
});

function FaqsPage() {
  return (
    <main className="inner-page faqs-route">
      <SiteHeader />
      <section className="faq-page section-pad">
        <header className="faq-heading">
          <p>FAQ</p>
          <h1>Got Questions?</h1>
          <span>If you have any more questions, please message <a href={supportEmail}>signalconnectafricaofficial@gmail.com</a>. Our team will respond promptly to you.</span>
        </header>
        <div className="faq-page-list">
          {questions.map(([question, answer], index) => (
            <article key={question}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h2>{question}</h2>
                <p>{answer}</p>
                {index === 1 && <a href={supportEmail}>You can request more info here.</a>}
                {index === 2 && <><a href={supportEmail}>Need more details? Request them here.</a><a href="https://screenapp.io/app/#/shared/QRpeo4tvGE">Watch explainer Video</a></>}
                {index === 3 && <a href={connectUrl}>Start here.</a>}
              </div>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}