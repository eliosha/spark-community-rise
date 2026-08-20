import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  GraduationCap,
  Coins,
  Leaf,
  HeartPulse,
  Users,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/site/Page";
import heroImage from "@/assets/hero-community.jpg";

const title = "TIIF — Inspiring People, Empowering Communities in Western Uganda";
const description =
  "The Inspired to Inspire Foundation works with children, youth, women and households in rural Kanungu District, Uganda to build skills, livelihoods and resilient communities.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const focusAreas = [
  {
    icon: GraduationCap,
    title: "Education & Skills",
    text: "Moving young people from limited opportunity to independence.",
  },
  {
    icon: Coins,
    title: "Economic Empowerment",
    text: "From savings to affordable credit to investment and growth.",
  },
  {
    icon: Leaf,
    title: "Environment & Climate",
    text: "Protecting nature while creating economic opportunity.",
  },
  {
    icon: HeartPulse,
    title: "Health & Nutrition",
    text: "Building healthier households through education and awareness.",
  },
  {
    icon: Users,
    title: "Gender Equality",
    text: "Empowering women and girls as agents of transformation.",
  },
  {
    icon: ShieldCheck,
    title: "GBV Prevention & Response",
    text: "Preventing gender-based violence and supporting survivors to recover safely.",
  },
];

const journey = [
  {
    label: "From",
    items: ["Vulnerability", "Limited opportunities", "Financial exclusion"],
  },
  { label: "Through", items: ["Education", "Savings", "Mentorship", "Community action"] },
  { label: "To", items: ["Income", "Resilience", "Enterprise", "Community transformation"] },
];

function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImage}
          alt="Members of a village savings group meeting under a tree in rural Western Uganda"
          width={1920}
          height={1280}
          className="absolute inset-0 -z-10 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 gradient-hero opacity-90" />
        <div className="mx-auto max-w-6xl px-4 py-28 text-primary-foreground sm:py-36">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.25em] opacity-85">
            The Inspired to Inspire Foundation
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.1] sm:text-6xl">
            Inspiring People. Empowering Communities. Creating Sustainable Futures.
          </h1>
          <p className="mt-6 max-w-2xl text-lg opacity-90">
            We work with underserved children, youth, women, and households in rural Western Uganda
            to build skills, strengthen livelihoods, expand opportunities, and create resilient
            communities.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="lg">
              <Link to="/programs">
                Our Work <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/impact">Our Impact</Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/get-involved">Partner With Us</Link>
            </Button>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <SectionHeading
            eyebrow="The challenge & our response"
            title="Breaking cycles that reinforce one another"
          />
          <div className="space-y-4 text-[15px] leading-relaxed text-muted-foreground">
            <p>
              Communities in rural and last-mile areas face interconnected challenges: limited
              access to quality education, unemployment, poverty, and environmental vulnerability.
              These challenges reinforce one another, creating cycles of dependency.
            </p>
            <p>
              TIIF exists to help communities break these cycles. We believe people should not be
              limited by the circumstances into which they are born. Our work connects knowledge,
              skills, finance, and opportunity — creating pathways toward self-reliance, dignity,
              and sustainable livelihoods.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeading eyebrow="Our focus areas" title="Six connected pathways" centered />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area) => (
            <Link
              key={area.title}
              to="/programs"
              className="group rounded-xl border border-border bg-card p-6 shadow-soft transition-transform hover:-translate-y-1"
            >
              <span className="grid size-11 place-items-center rounded-lg bg-secondary text-primary">
                <area.icon className="size-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">{area.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{area.text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="The change journey"
          title="From vulnerability to community transformation"
          centered
        />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {journey.map((stage, i) => (
            <div
              key={stage.label}
              className="relative rounded-xl border border-border bg-card p-7 shadow-soft"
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
              {i < 2 ? (
                <ArrowRight className="absolute -right-3 top-1/2 hidden size-6 -translate-y-1/2 text-primary md:block" />
              ) : null}
            </div>
          ))}
        </div>
      </Section>

      <section className="gradient-hero section-y text-primary-foreground">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] opacity-80">
            Our big idea
          </p>
          <h2 className="mt-4 text-2xl font-bold sm:text-4xl">
            We don't simply deliver projects. We build pathways to opportunity.
          </h2>
          <p className="mt-5 opacity-90">
            We believe every person has potential. Our role is to help unlock it. Join us in turning
            community potential into lasting opportunity.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild variant="gold" size="lg">
              <Link to="/get-involved">Partner With Us</Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/get-involved">Donate</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
