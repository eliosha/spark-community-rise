import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Page";

const title = "News & Updates — The Inspired to Inspire Foundation";
const description =
  "Updates, field notes and event highlights from TIIF's work with communities in Kihihi Subcounty, Kanungu District, Uganda.";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/news" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/news" }],
  }),
  component: News,
});

const posts = [
  {
    date: "Recent",
    tag: "Environment",
    title: "TIIF plants 1,000 trees in Kihihi",
    excerpt:
      "Community members, schools and VSLA groups came together for a tree-planting drive across parishes in Kihihi Subcounty.",
  },
  {
    date: "Recent",
    tag: "Financial inclusion",
    title: "New VSLA group graduates from financial literacy training",
    excerpt:
      "A newly formed savings group completed training in record keeping, loan management and business planning.",
  },
  {
    date: "Recent",
    tag: "People",
    title: "Spotlight: a day in the life of a community mentor",
    excerpt:
      "Follow-up and mentorship is where training turns into income. Meet one of the mentors who makes that happen.",
  },
];

function News() {
  return (
    <>
      <PageHero
        eyebrow="News & updates"
        title="From the Field"
        intro="Stories, updates and reports from our work across Kanungu District."
      />

      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <article
              key={p.title}
              className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-soft"
            >
              <div className="flex items-center gap-3 text-xs">
                <span className="rounded-full bg-secondary px-3 py-1 font-semibold text-secondary-foreground">
                  {p.tag}
                </span>
                <span className="text-muted-foreground">{p.date}</span>
              </div>
              <h2 className="mt-4 font-display text-lg font-bold">{p.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.excerpt}</p>
            </article>
          ))}
        </div>
        <p className="mt-10 text-sm text-muted-foreground">
          Have a story or photos from a TIIF activity? Send them to our team and we will feature
          them here.
        </p>
      </Section>
    </>
  );
}
