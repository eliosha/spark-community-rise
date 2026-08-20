import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, SectionHeading } from "@/components/site/Page";
import youth from "@/assets/youth-skills.jpg";
import environment from "@/assets/environment.jpg";

const title = "Our Programs — Education, Livelihoods, Environment & Health | TIIF";
const description =
  "TIIF programs: education and skills, VSLA economic empowerment, environmental conservation, women and girls empowerment, and health, nutrition and GBV prevention.";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/programs" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/programs" }],
  }),
  component: Programs,
});

const vslaCycle = ["Save", "Borrow", "Invest", "Earn", "Repay", "Reinvest", "Grow"];
const youthPath = [
  "Limited opportunity",
  "Skills",
  "Confidence",
  "Enterprise / Employment",
  "Income",
  "Independence",
];

function Programs() {
  return (
    <>
      <PageHero
        eyebrow="Our programs"
        title="Our Work"
        intro="Five interconnected program areas that together build the capacity of a community to thrive."
      />

      <Section>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="A. Education, skills & youth development"
              title="Education should lead to opportunity"
              lead="We work with children and youth who have limited access, providing practical skills in vocational trades, digital literacy, financial literacy, entrepreneurship, and leadership."
            />
            <ul className="mt-6 flex flex-wrap gap-2">
              {youthPath.map((p) => (
                <li
                  key={p}
                  className="rounded-full border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground"
                >
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-lg border-l-4 border-gold bg-muted p-4 text-sm">
              Our long-term ambition is to reach <strong>20,000 youth and young mothers</strong>{" "}
              with skills development opportunities between 2025 and 2030.
            </p>
          </div>
          <img
            src={youth}
            alt="Young people learning digital skills on laptops in a training centre"
            width={1200}
            height={912}
            loading="lazy"
            className="rounded-xl object-cover shadow-lift"
          />
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeading
          eyebrow="B. Economic empowerment & financial inclusion"
          title="Village Savings and Loan Associations (VSLA)"
          lead="Our signature economic model builds financial discipline and provides access to affordable credit."
        />
        <div className="mt-10 flex flex-wrap gap-2">
          {vslaCycle.map((s, i) => (
            <span key={s} className="flex items-center gap-2">
              <span className="rounded-lg bg-card px-4 py-2 text-sm font-semibold shadow-soft">
                {s}
              </span>
              {i < vslaCycle.length - 1 ? <span className="text-gold">→</span> : null}
            </span>
          ))}
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <p className="text-sm leading-relaxed text-muted-foreground">
            We provide affordable seed financing to selected VSLA groups (approximately 2% monthly),
            enabling them to on-lend to members for productive activities.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Our long-term ambition is to develop the <strong className="text-foreground">Inspire
            Village Bank</strong>, a sustainable mechanism for rural people to access comfortable
            loans and build stronger household economies.
          </p>
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <img
            src={environment}
            alt="Community members planting tree seedlings on a hillside"
            width={1200}
            height={912}
            loading="lazy"
            className="order-last rounded-xl object-cover shadow-lift md:order-first"
          />
          <div>
            <SectionHeading
              eyebrow="C. Environment & climate resilience"
              title="Conservation that pays"
              lead="Our communities live near Queen Elizabeth National Park, so environmental sustainability is critical. Our work includes tree planting, waste management, climate-smart agriculture, and community climate action."
            />
            <p className="mt-6 font-display text-lg font-medium">
              People should not have to choose between earning a living and protecting the
              environment.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-7 shadow-soft">
            <p className="font-display text-xs font-bold uppercase tracking-[0.15em] text-primary">
              D. Women & girls empowerment
            </p>
            <h2 className="mt-3 font-display text-xl font-bold">Agents of transformation</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              We strengthen access to economic opportunities, skills, leadership, and information
              while addressing the social barriers women and girls face. Empowering a woman
              influences an entire household and community.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-7 shadow-soft">
            <p className="font-display text-xs font-bold uppercase tracking-[0.15em] text-primary">
              E. Health, nutrition & GBV prevention
            </p>
            <h2 className="mt-3 font-display text-xl font-bold">Healthier, safer households</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Health is linked to income, food security, and gender. Our approach emphasises
              prevention, community participation, and access to information — and works towards
              communities where women and girls can live safely and participate equally in social
              and economic life.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
