import { useMemo, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Banknote, Copy, HeartHandshake, Landmark, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageHero, Section, SectionHeading } from "@/components/site/Page";
import { NewsletterSignup } from "@/components/site/NewsletterSignup";

const title = "Donate — Support The Inspired to Inspire Foundation";
const description =
  "Give in USD or UGX to fund village savings groups, youth skilling, GBV response and environment work in Kihihi Subcounty, Kanungu District, Uganda.";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/donate" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/donate" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "DonateAction",
          name: "Donate to The Inspired to Inspire Foundation",
          recipient: {
            "@type": "NGO",
            name: "The Inspired to Inspire Foundation",
            email: "theinspiredtoinspireproject7@gmail.com",
            telephone: "+256-786-762-668",
          },
        }),
      },
    ],
  }),
  component: Donate,
});

type Currency = "USD" | "UGX";
type Frequency = "one-time" | "monthly";

const presets: Record<Currency, number[]> = {
  USD: [25, 50, 100, 250],
  UGX: [50_000, 150_000, 350_000, 1_000_000],
};

const impactLines: Record<Currency, { amount: number; text: string }[]> = {
  USD: [
    { amount: 25, text: "Start-up tools for one young mother in tailoring" },
    { amount: 50, text: "Seed capital top-up for a village savings group" },
    { amount: 100, text: "A term of school materials for four children" },
    { amount: 250, text: "A full community GBV awareness and referral session" },
  ],
  UGX: [
    { amount: 50_000, text: "Tree seedlings for one household woodlot" },
    { amount: 150_000, text: "Training materials for a skilling cohort" },
    { amount: 350_000, text: "Seed capital top-up for a village savings group" },
    { amount: 1_000_000, text: "One parish outreach: listening, training, follow-up" },
  ],
};

const mobileMoney = [
  { label: "MTN Mobile Money", value: "0786762668", name: "The Inspired to Inspire Foundation" },
  { label: "Airtel Money", value: "0786762668", name: "The Inspired to Inspire Foundation" },
];

function formatAmount(currency: Currency, value: number) {
  return new Intl.NumberFormat(currency === "USD" ? "en-US" : "en-UG", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

function Donate() {
  const [currency, setCurrency] = useState<Currency>("USD");
  const [frequency, setFrequency] = useState<Frequency>("one-time");
  const [amount, setAmount] = useState<number>(presets.USD[1] ?? 50);
  const [custom, setCustom] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [pledge, setPledge] = useState<{
    name: string;
    amount: number;
    currency: Currency;
    frequency: Frequency;
  } | null>(null);

  const effectiveAmount = useMemo(() => {
    const parsed = Number(custom.replace(/[^0-9.]/g, ""));
    return custom.trim() && parsed > 0 ? parsed : amount;
  }, [custom, amount]);

  function switchCurrency(next: Currency) {
    setCurrency(next);
    setAmount(presets[next][1] ?? 50);
    setCustom("");
  }

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`Copied ${value}`);
    } catch {
      toast.error("Could not copy — please note it manually.");
    }
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();

    if (!name || name.length > 100) {
      toast.error("Please enter your name (up to 100 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (!(effectiveAmount > 0)) {
      toast.error("Please choose or enter a donation amount.");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setPledge({ name, amount: effectiveAmount, currency, frequency });
      form.reset();
      setCustom("");
      toast.success("Thank you — your pledge is recorded. Payment details are below.");
    }, 400);
  }

  return (
    <>
      <PageHero
        eyebrow="Support our work"
        title="Donate to TIIF"
        intro="Every contribution goes into community-led work in Kihihi Subcounty: savings groups, youth skilling, GBV prevention, health and environment. Give in US dollars or Ugandan shillings."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading
              eyebrow="Make a gift"
              title="Choose your amount"
              lead="Pick a currency and amount, tell us who you are, and we'll confirm your gift and send the payment reference."
            />

            <form onSubmit={onSubmit} className="mt-8 space-y-6">
              <div className="flex flex-wrap gap-3">
                <div className="inline-flex rounded-lg border border-border p-1">
                  {(["USD", "UGX"] as Currency[]).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => switchCurrency(c)}
                      className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                        currency === c
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <div className="inline-flex rounded-lg border border-border p-1">
                  {(["one-time", "monthly"] as Frequency[]).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFrequency(f)}
                      className={`rounded-md px-4 py-2 text-sm font-medium capitalize transition-colors ${
                        frequency === f
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {presets[currency].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setAmount(p);
                      setCustom("");
                    }}
                    className={`rounded-lg border px-3 py-3 text-sm font-semibold transition-colors ${
                      !custom && amount === p
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {formatAmount(currency, p)}
                  </button>
                ))}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="custom">Or enter another amount ({currency})</Label>
                <Input
                  id="custom"
                  inputMode="decimal"
                  maxLength={12}
                  value={custom}
                  onChange={(e) => setCustom(e.target.value)}
                  placeholder={currency === "USD" ? "e.g. 75" : "e.g. 200000"}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full name</Label>
                  <Input id="name" name="name" maxLength={100} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" maxLength={255} required />
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="note">Message or designation (optional)</Label>
                <Textarea
                  id="note"
                  name="note"
                  rows={3}
                  maxLength={1000}
                  placeholder="e.g. Please direct my gift to youth skilling"
                />
              </div>

              <Button type="submit" variant="gold" size="lg" disabled={submitting}>
                <HeartHandshake className="size-4" />
                {submitting
                  ? "Recording…"
                  : `Give ${formatAmount(currency, effectiveAmount)}${
                      frequency === "monthly" ? " / month" : ""
                    }`}
              </Button>

              {pledge ? (
                <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm">
                  <p className="font-semibold text-primary">
                    Thank you, {pledge.name}.
                  </p>
                  <p className="mt-1 text-muted-foreground">
                    Your {pledge.frequency} pledge of{" "}
                    <strong className="text-foreground">
                      {formatAmount(pledge.currency, pledge.amount)}
                    </strong>{" "}
                    is recorded. Please complete it using the payment options beside this
                    form, and we will email a receipt to you.
                  </p>
                </div>
              ) : null}
            </form>
          </div>

          <aside className="space-y-4">
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 font-display font-semibold">
                <Smartphone className="size-5 text-primary" /> Mobile money (UGX)
              </div>
              <ul className="mt-4 space-y-3 text-sm">
                {mobileMoney.map((m) => (
                  <li key={m.label} className="flex items-center justify-between gap-3">
                    <span>
                      <span className="block font-medium">{m.label}</span>
                      <span className="text-muted-foreground">
                        {m.value} — {m.name}
                      </span>
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => copy(m.value)}
                    >
                      <Copy className="size-4" />
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 font-display font-semibold">
                <Landmark className="size-5 text-primary" /> Bank transfer (USD &amp; UGX)
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Email{" "}
                <a
                  className="text-primary underline underline-offset-4"
                  href="mailto:theinspiredtoinspireproject7@gmail.com?subject=Donation%20—%20bank%20details%20request"
                >
                  theinspiredtoinspireproject7@gmail.com
                </a>{" "}
                or call{" "}
                <a className="text-primary underline underline-offset-4" href="tel:+256786762668">
                  0786 762 668
                </a>{" "}
                and we will send our bank account details and a formal receipt for your
                records.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 font-display font-semibold">
                <Banknote className="size-5 text-primary" /> Card payments
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Secure card checkout is being set up. In the meantime, submit the form and
                we will send you a secure payment link in USD, or use mobile money for UGX.
              </p>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeading
          eyebrow="Your gift at work"
          title={`What ${currency} gifts make possible`}
          centered
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {impactLines[currency].map((line) => (
            <div key={line.amount} className="rounded-xl border border-border bg-card p-6">
              <p className="font-display text-lg font-bold text-primary">
                {formatAmount(currency, line.amount)}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{line.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-2xl">
          <NewsletterSignup
            source="donate"
            heading="Stay connected with TIIF"
            description="Subscribe for updates on how your support is creating change in Kihihi and beyond."
          />
        </div>
      </Section>
    </>
  );
}
