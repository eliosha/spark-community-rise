import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, SectionHeading } from "@/components/site/Page";
import { User } from "lucide-react";

const title = "Our Team — The Inspired to Inspire Foundation";
const description =
  "Meet the people behind TIIF: our Founder & Executive Director, Board of Directors, and dedicated staff working in Kihihi, Kanungu District, Uganda.";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/team" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/team" }],
  }),
  component: Team,
});

function TeamMemberCard({
  name,
  role,
  bio,
  featured = false,
}: {
  name: string;
  role: string;
  bio?: string | undefined;
  featured?: boolean;
}) {

  return (
    <div
      className={`rounded-xl border border-border bg-card p-6 shadow-soft ${
        featured ? "md:col-span-2 md:flex md:gap-8 md:items-center" : ""
      }`}
    >
      <div
        className={`grid place-items-center rounded-full bg-secondary text-secondary-foreground ${
          featured ? "size-28 text-3xl mx-auto md:mx-0" : "size-24 text-2xl mx-auto"
        }`}
      >
        <User className="opacity-60" />
      </div>
      <div className={featured ? "mt-5 md:mt-0 md:flex-1 text-center md:text-left" : "mt-5 text-center"}>
        <h3 className="font-display text-lg font-bold text-primary">{name}</h3>
        <p className="mt-1 text-sm font-semibold text-gold">{role}</p>
        {bio ? <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{bio}</p> : null}
      </div>
    </div>
  );
}

function TeamGrid({
  members,
}: {
  members: { name: string; role: string; bio?: string }[];
}) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {members.map((m) => (
        <TeamMemberCard key={m.name} name={m.name} role={m.role} bio={m.bio} />
      ))}
    </div>
  );
}

function Team() {
  const boardMembers = Array.from({ length: 7 }, (_, i) => ({
    name: `Board Member ${i + 1}`,
    role: "Board of Directors",
    bio: "Details to be added.",
  }));

  const staffMembers = [
    { name: "Staff Member 1", role: "Program Officer", bio: "Details to be added." },
    { name: "Staff Member 2", role: "Field Coordinator", bio: "Details to be added." },
    { name: "Staff Member 3", role: "Finance & Admin", bio: "Details to be added." },
    { name: "Staff Member 4", role: "Community Facilitator", bio: "Details to be added." },
  ];

  return (
    <>
      <PageHero
        eyebrow="Our people"
        title="The Team Behind TIIF"
        intro="Committed, community-rooted leaders working together to create lasting change in rural Western Uganda."
      />

      <Section>
        <SectionHeading
          eyebrow="Leadership"
          title="Founder & Executive Director"
          lead="Elizabeth started TIIF from a belief that local people are the best architects of their own development."
        />
        <div className="mt-10 max-w-3xl">
          <TeamMemberCard
            name="Elizabeth Ekyasiimire"
            role="Founder & Executive Director"
            bio="Elizabeth leads the Inspired to Inspire Foundation with a vision for resilient, empowered communities where every person has the opportunity to learn, thrive, earn, and contribute to sustainable development."
            featured
          />
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeading
          eyebrow="Governance"
          title="Board of Directors"
          lead="Our seven-member Board provides strategic oversight, accountability, and guidance to keep TIIF mission-focused and community-driven."
        />
        <div className="mt-10">
          <TeamGrid members={boardMembers} />
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Operations"
          title="Staff Team"
          lead="The staff team turns TIIF’s programs into daily action on the ground in Kihihi and surrounding parishes."
        />
        <div className="mt-10">
          <TeamGrid members={staffMembers} />
        </div>
      </Section>
    </>
  );
}
