import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, SectionHeading } from "@/components/site/Page";
import landscape from "@/assets/landscape-qenp.jpg";

const title = "Our Impact — Where TIIF Works and Stories of Change";
const description =
  "TIIF works across 12 parishes and roughly 134 villages in Kihihi Subcounty, Kanungu District, with priority given to last-mile communities near Queen Elizabeth National Park.";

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
  "Children & youth",
  "Young mothers",
  "Women",
  "Smallholder farmers",
  "Low-income households",
  "VSLA groups",
  "Vulnerable community members",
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
        title="The Journey to Resilience"
        intro="Rooted in Kihihi Subcounty, reaching the last mile."
        image={landscape}
      />

      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <SectionHeading
            eyebrow="Where we work"
            title="Kihihi Subcounty, Kanungu District, Western Uganda"
            lead="Our area of operation includes 12 parishes and approximately 134 villages, with particular attention to last-mile communities near Queen Elizabeth National Park."
          />
          <div className="grid grid-cols-3 gap-4 self-start">
            {[
              { n: "12", l: "Parishes" },
              { n: "134", l: "Villages" },
              { n: "2022", l: "Founded" },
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

      <Section>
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
    </>
  );
}
