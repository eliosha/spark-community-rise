import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, SectionHeading, Prose } from "@/components/site/Page";
import landscape from "@/assets/landscape-qenp.jpg";

const title = "About Us — The Inspired to Inspire Foundation";
const description =
  "Founded on 2 March 2021 in Kihihi Subcounty, Kanungu District, TIIF believes people should not be limited by the circumstances into which they are born.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const differentiators = [
  "Lived experience",
  "Community knowledge",
  "Practical skills",
  "Financial inclusion",
  "Environmental action",
  "Partnerships & evidence",
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Our Story. Our Purpose."
        intro="A community-based organization rooted in the communities we serve."
        image={landscape}
      />

      <Section>
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <SectionHeading eyebrow="Our story" title="Founded on 2 March 2021, rooted in Kihihi" />
          <Prose>
            <p>
              The Inspired to Inspire Foundation (TIIF) was established in Kihihi Subcounty, Kanungu
              District, from a simple belief: <strong>people should not be limited by the
              circumstances into which they are born.</strong> With the right opportunities,
              knowledge, skills, resources, and support, individuals and communities can create
              better futures for themselves.
            </p>
            <p>
              We are a community-based organization working with underserved children, youth, women,
              and households, including those in last-mile communities neighbouring Queen Elizabeth
              National Park.
            </p>
          </Prose>
        </div>
      </Section>

      <Section tone="sand">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              label: "Our Vision",
              text: "A resilient and empowered community where every person has the opportunity to learn, thrive, earn, and contribute to sustainable development.",
            },
            {
              label: "Our Mission",
              text: "To empower underserved children, youth, women, and households with knowledge, practical skills, financial opportunities, and community-led solutions that improve livelihoods, resilience, equality, and wellbeing.",
            },
            {
              label: "Our Core Belief",
              text: "Lasting change happens when communities are not treated as beneficiaries, but as partners and owners of their own development.",
            },
          ].map((card) => (
            <div key={card.label} className="rounded-xl border border-border bg-card p-7 shadow-soft">
              <h2 className="font-display text-lg font-bold text-primary">{card.label}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="What makes us different"
          title="Connected to the community, not parachuted in"
          lead="We understand the realities of the people we serve because our work is rooted in the communities themselves. Instead of creating dependency, TIIF builds people's capacity to identify their own challenges, develop solutions, and sustain progress."
        />
        <div className="mt-10 flex flex-wrap gap-3">
          {differentiators.map((d) => (
            <span
              key={d}
              className="rounded-full border border-border bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground"
            >
              {d}
            </span>
          ))}
        </div>
        <p className="mt-10 max-w-3xl border-l-4 border-gold pl-5 font-display text-lg font-medium">
          We do not see education, livelihoods, gender, health, and the environment as separate
          issues. We see them as interconnected parts of a community's ability to thrive.
        </p>
      </Section>
    </>
  );
}
