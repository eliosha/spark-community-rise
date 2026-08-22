import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section, SectionHeading } from "@/components/site/Page";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import landscape from "@/assets/landscape-qenp.jpg";

const title = "Our Impact — Where TIIF Works and Stories of Change";
const description =
  "TIIF works across 12 parishes and roughly 134 villages in Kihihi Subcounty, Kanungu District, with an ambition to reach 20,000 youth and young mothers with skills between 2025 and 2030.";

export const Route = createFileRoute("/impact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/impact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/impact" }],
  }),
  component: Impact,
});

const groups = [
  "Children",
  "Youth",
  "Young mothers",
  "Women",
  "Smallholder farmers",
  "Low-income households",
  "VSLA groups",
  "School-going & out-of-school youth",
  "Vulnerable community members",
];

const journey = [
  {
    label: "From",
    items: [
      "Vulnerability",
      "Limited opportunities",
      "Unemployment",
      "Financial exclusion",
      "Low skills",
      "Environmental pressure",
    ],
  },
  {
    label: "Through",
    items: [
      "Education",
      "Skills",
      "Savings",
      "Affordable finance",
      "Mentorship",
      "Entrepreneurship",
      "Community action",
      "Partnerships",
    ],
  },
  {
    label: "To",
    items: [
      "Income",
      "Employment",
      "Enterprise",
      "Resilience",
      "Confidence",
      "Leadership",
      "Environmental sustainability",
      "Community transformation",
    ],
  },
];

const longTerm = [
  "Children have equitable access to education and skills.",
  "Youth can transition into decent work and entrepreneurship.",
  "Women have greater economic independence.",
  "Households have stronger and more diversified incomes.",
  "Communities have access to affordable financial services.",
  "Young people participate in solving community problems.",
  "Communities protect and benefit sustainably from their environment.",
  "Vulnerable people experience greater dignity, safety and inclusion.",
];

const measures = [
  { k: "Participation", v: "People reached, group membership and retention across programs." },
  { k: "Skills", v: "Practical, digital, financial and entrepreneurship competencies gained." },
  { k: "Income & livelihoods", v: "Household income, savings, loans taken and businesses started." },
  { k: "Resilience", v: "Food security, assets built and ability to withstand shocks." },
  { k: "Environment", v: "Trees planted, waste managed and climate-smart practices adopted." },
  { k: "Equality & safety", v: "Women's participation, leadership and GBV prevention outcomes." },
];

const stories = [
  {
    tag: "VSLA",
    title: "From small savings to growing businesses",
    text: "A group of women using the Save to Grow model moved from saving small amounts to taking affordable loans, investing in their businesses and increasing household income and resilience.",
  },
  {
    tag: "Youth skills",
    title: "Digital skills that open doors",
    text: "A young person who gained digital literacy skills is now using them to find online work and support their family.",
  },
];

function Impact() {
  return (
    <>
      <PageHero
        eyebrow="Our impact"
        title="From Vulnerability to Opportunity"
        intro="Rooted in Kihihi Subcounty, reaching the last mile — and measured by what changes in people's lives."
        image={landscape}
      />

      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <SectionHeading
            eyebrow="Where we work"
            title="Kihihi Subcounty, Kanungu District, Western Uganda"
            lead="Our area of operation includes 12 parishes and approximately 134 villages, with particular attention to last-mile communities neighbouring Queen Elizabeth National Park."
          />
          <div className="grid grid-cols-2 gap-4 self-start sm:grid-cols-4">
            {[
              { n: "12", l: "Parishes" },
              { n: "134", l: "Villages" },
              { n: "20,000", l: "Youth & young mothers targeted by 2030" },
              { n: "2%", l: "Monthly seed financing rate to VSLAs" },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-xl border border-border bg-card p-5 text-center shadow-soft"
              >
                <p className="font-display text-2xl font-bold text-primary">{s.n}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeading
          eyebrow="The change journey"
          title="From → Through → To"
          lead="Our ultimate goal: people and communities with the power, resources, skills and opportunities to shape their own future."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {journey.map((stage) => (
            <div
              key={stage.label}
              className="rounded-xl border border-border bg-card p-7 shadow-soft"
            >
              <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-gold">
                {stage.label}
              </span>
              <ul className="mt-4 space-y-2 text-sm">
                {stage.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Priority groups" title="Who we work with" />
        <div className="mt-8 flex flex-wrap gap-3">
          {groups.map((g) => (
            <span
              key={g}
              className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium"
            >
              {g}
            </span>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid gap-10 md:grid-cols-2">
          <SectionHeading
            eyebrow="How we measure"
            title="What we track, and why"
            lead="We measure so we can learn and improve. Figures are published as our monitoring data is verified."
          />
          <dl className="space-y-4">
            {measures.map((m) => (
              <div key={m.k} className="rounded-xl border border-border bg-card p-5 shadow-soft">
                <dt className="font-display text-sm font-semibold">{m.k}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{m.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Our long-term impact"
          title="The communities we are working towards"
        />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {longTerm.map((l) => (
            <li
              key={l}
              className="flex items-start gap-3 rounded-xl border border-border bg-card p-5 text-sm shadow-soft"
            >
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" />
              {l}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="sand">
        <SectionHeading
          eyebrow="Stories of change"
          title="Change told by the people living it"
          lead="Illustrative stories from our programs. Real names, photos and results are added as our monitoring data is verified."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {stories.map((s) => (
            <article
              key={s.title}
              className="rounded-xl border border-border bg-card p-7 shadow-soft"
            >
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                {s.tag}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <section className="gradient-hero section-y text-primary-foreground">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Help us turn community potential into lasting opportunity
          </h2>
          <p className="mt-4 opacity-90">
            Every resource invested in our work should create meaningful and measurable value for
            the communities we serve.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild variant="gold" size="lg">
              <Link to="/get-involved">
                Partner With Us <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/programs">Our Programs</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
