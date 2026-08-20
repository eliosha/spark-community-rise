import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, SectionHeading } from "@/components/site/Page";

const title = "Our Approach — How TIIF Creates Lasting Change";
const description =
  "The Listen to Scale model: listen, equip, connect, invest, support, measure, scale — TIIF's seven-step pathway from vulnerability to opportunity.";

export const Route = createFileRoute("/approach")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/approach" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/approach" }],
  }),
  component: Approach,
});

const steps = [
  {
    name: "Listen",
    text: "We begin by listening to communities and understanding their lived experiences, needs, and existing strengths.",
  },
  {
    name: "Equip",
    text: "We provide knowledge, practical skills, mentorship, financial literacy, digital skills, and entrepreneurship training.",
  },
  {
    name: "Connect",
    text: "We connect community members with markets, networks, institutions, mentors, and partners.",
  },
  {
    name: "Invest",
    text: "We provide or facilitate access to affordable finance, seed capital, and savings mechanisms.",
  },
  {
    name: "Support",
    text: "Training alone is not enough. We provide follow-up, mentorship, and technical assistance so people can apply what they learn.",
  },
  {
    name: "Measure",
    text: "We track participation, income, skills, and environmental outcomes to understand what works.",
  },
  {
    name: "Scale",
    text: "Successful models are documented, replicated, and expanded through partnerships.",
  },
];

const formula = [
  "Knowledge",
  "Skills",
  "Access to finance",
  "Opportunity",
  "Support",
  "Community ownership",
];

function Approach() {
  return (
    <>
      <PageHero
        eyebrow="Our approach"
        title="How We Create Lasting Change"
        intro="From vulnerability to opportunity — a model designed with communities, not for them."
      />

      <Section>
        <SectionHeading
          eyebrow="Our mode of change"
          title="What sustainable transformation requires"
          centered
        />
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {formula.map((f, i) => (
            <span key={f} className="flex items-center gap-3">
              <span className="rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium shadow-soft">
                {f}
              </span>
              <span className="font-display text-lg font-bold text-gold">
                {i === formula.length - 1 ? "=" : "+"}
              </span>
            </span>
          ))}
          <span className="rounded-lg bg-primary px-5 py-2.5 font-display text-sm font-bold text-primary-foreground">
            Sustainable change
          </span>
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeading
          eyebrow="The listen to scale model"
          title="Seven steps, one continuous cycle"
          lead="Listen → Equip → Connect → Invest → Support → Measure → Scale"
        />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => (
            <li
              key={step.name}
              className="rounded-xl border border-border bg-card p-6 shadow-soft"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <h3 className="font-display text-base font-bold uppercase tracking-wide">
                  {step.name}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHeading eyebrow="Theory of change" title="If we… then… which will contribute to…" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              k: "If we",
              v: "listen to communities, equip them with relevant skills, improve access to affordable finance, and connect them to opportunities…",
            },
            {
              k: "Then",
              v: "children, youth, and women will become more economically empowered and resilient…",
            },
            {
              k: "Which will contribute to",
              v: "a journey from reduced vulnerability to empowered, sustainable communities.",
            },
          ].map((b) => (
            <div key={b.k} className="rounded-xl border-t-4 border-gold bg-card p-6 shadow-soft">
              <p className="font-display text-xs font-bold uppercase tracking-[0.15em] text-primary">
                {b.k}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{b.v}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
