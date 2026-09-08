import { createFileRoute, Link } from "@tanstack/react-router";
import { Handshake, HeartHandshake, Users, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero, Section, SectionHeading } from "@/components/site/Page";

const title = "Get Involved — Partner, Donate or Volunteer with TIIF";
const description =
  "Partner with The Inspired to Inspire Foundation, support our work, or volunteer your skills to help build locally owned, sustainable solutions in rural Uganda.";

export const Route = createFileRoute("/get-involved")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/get-involved" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/get-involved" }],
  }),
  component: GetInvolved,
});

const ways = [
  {
    icon: Handshake,
    title: "Partner With Us",
    text: "Are you a foundation, company, or institution looking to support community-led development in Uganda? Let's talk.",
    cta: "Contact us for partnerships",
  },
  {
    icon: HeartHandshake,
    title: "Support Our Work",
    text: "We are committed to being a trusted steward of resources. Every resource invested is used to create meaningful and measurable value for the communities we serve.",
    cta: "Donate now",
  },
  {
    icon: Users,
    title: "Volunteer / Mentor",
    text: "Offer your time, skills, or mentorship to support our team and the communities we serve.",
    cta: "Get in touch",
  },
];

function GetInvolved() {
  return (
    <>
      <PageHero
        eyebrow="Get involved"
        title="Partner With Us to Build Lasting Opportunity"
        intro="Sustainable impact requires collaboration. We seek partners who share our vision of locally owned, sustainable, and scalable solutions."
      />

      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {ways.map((w) => (
            <div
              key={w.title}
              className="flex flex-col rounded-xl border border-border bg-card p-7 shadow-soft"
            >
              <span className="grid size-11 place-items-center rounded-lg bg-secondary text-primary">
                <w.icon className="size-5" />
              </span>
              <h2 className="mt-4 font-display text-lg font-bold">{w.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
              <Button asChild variant={w.title === "Support Our Work" ? "gold" : "default"} className="mt-6">
                <Link to="/contact">{w.cta}</Link>
              </Button>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="sand">
        <div className="grid gap-10 md:grid-cols-2">
          <SectionHeading
            eyebrow="Our partnership philosophy"
            title="We work with those who build with communities"
            lead="We welcome government institutions, schools, foundations, private-sector companies, and financial institutions who share our vision."
          />
          <div className="rounded-xl border-l-4 border-gold bg-card p-7 shadow-soft">
            <h3 className="font-display text-lg font-bold">Our Commitment</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              As we grow, we are committed to strengthening our governance, financial management,
              monitoring, evaluation, accountability, transparency, and partnerships.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Collaborators"
          title="Our Partners"
          lead="We are proud to work alongside organisations that share our commitment to climate action, community empowerment, and sustainable development."
          centered
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              name: "Girls for Climate Action",
              description:
                "A youth-led movement advancing climate justice and equipping young people — especially girls and women — to lead environmental action in their communities.",
              url: "https://girlsforclimateaction.org",
            },
            {
              name: "CIVFUND",
              description:
                "A funding and capacity-building partner supporting community initiatives that create lasting social, economic, and environmental impact.",
              url: "https://civfund.org",
            },
          ].map((partner) => (
            <div
              key={partner.name}
              className="flex flex-col rounded-xl border border-border bg-card p-7 shadow-soft"
            >
              <span className="grid size-12 place-items-center rounded-lg bg-secondary text-primary">
                <Globe className="size-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-primary">{partner.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {partner.description}
              </p>
              <a
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                Visit website <span aria-hidden="true">→</span>
              </a>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
