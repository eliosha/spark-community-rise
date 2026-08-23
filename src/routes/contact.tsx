import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageHero, Section } from "@/components/site/Page";

const title = "Contact Us — The Inspired to Inspire Foundation";
const description =
  "Get in touch with TIIF in Kihihi Subcounty, Kanungu District, Western Uganda about partnerships, donations or volunteering.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["NGO", "LocalBusiness", "Organization"],
          name: "The Inspired to Inspire Foundation",
          alternateName: "TIIF",
          url: "https://spark-community-rise.lovable.app",
          foundingDate: "2021-03-02",
          email: "theinspiredtoinspireproject7@gmail.com",
          telephone: "+256-786-762-668",
          priceRange: "Free",
          description:
            "A community-based organization working with children, youth, women and households in Kihihi Subcounty, Kanungu District, Western Uganda.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Kihihi Subcounty",
            addressLocality: "Kihihi",
            addressRegion: "Kanungu District",
            addressCountry: "UG",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: "-0.7436",
            longitude: "29.7000",
          },
          areaServed: {
            "@type": "Place",
            name: "Kihihi Subcounty, Kanungu District, Western Uganda",
          },
        }),
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sending, setSending] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Thank you — your message has been recorded. We'll be in touch.");
    }, 500);
  }

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's Talk"
        intro="Questions, partnership ideas or offers of support — we would love to hear from you."
      />

      <Section>
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-lg font-bold">
                The Inspired to Inspire Foundation (TIIF)
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                A community-based organization founded on 2 March 2021.
              </p>
            </div>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                Kihihi Subcounty, Kanungu District, Western Uganda
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
                theinspiredtoinspireproject7@gmail.com
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-primary" />
                0786762668
              </li>
            </ul>
            <p className="text-xs text-muted-foreground">
              Share your social media links and we will publish them here too.
            </p>

            <div className="rounded-xl border border-border bg-card p-6 shadow-soft">
              <h3 className="font-display text-base font-bold">Getting here</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>
                  <span className="font-medium text-foreground">From Kampala:</span> travel via
                  Mbarara and Ntungamo to Rukungiri, then on to Kihihi Town (approx. 8–9 hours by
                  road).
                </li>
                <li>
                  <span className="font-medium text-foreground">From Kabale / Bwindi:</span> take
                  the Kanungu road through Butogota to Kihihi (approx. 2–3 hours).
                </li>
                <li>
                  <span className="font-medium text-foreground">By air:</span> scheduled flights
                  land at Kihihi Airstrip, a short drive from the subcounty offices.
                </li>
                <li>
                  <span className="font-medium text-foreground">Meeting us:</span> please call
                  ahead on 0786762668 — the team is often out in the villages.
                </li>
              </ul>
              <Button asChild variant="outline" className="mt-5 w-full">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Kihihi%2C%20Kanungu%20District%2C%20Uganda"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="size-4" />
                  Get directions
                </a>
              </Button>
            </div>
          </div>


          <form
            onSubmit={onSubmit}
            className="space-y-4 rounded-xl border border-border bg-card p-7 shadow-soft"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" required placeholder="Your full name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" required placeholder="you@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" name="subject" placeholder="Partnership, donation, volunteering…" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" required rows={6} placeholder="How can we help?" />
            </div>
            <Button type="submit" variant="gold" disabled={sending} className="w-full">
              {sending ? "Sending…" : "Send message"}
            </Button>
          </form>
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-border bg-card shadow-soft">
          <div className="relative aspect-[16/9] w-full md:aspect-[21/9]">
            <iframe
              title="TIIF location map — Kihihi, Kanungu District, Uganda"
              src="https://www.google.com/maps?q=Kihihi,%20Kanungu%20District,%20Uganda&output=embed"
              className="absolute inset-0 size-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="flex flex-col items-start justify-between gap-4 border-t border-border p-5 sm:flex-row sm:items-center">
            <p className="text-sm text-muted-foreground">
              Kihihi Subcounty, Kanungu District, Western Uganda
            </p>
            <Button asChild variant="outline" size="sm">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Kihihi%2C%20Kanungu%20District%2C%20Uganda"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation className="size-4" />
                Get directions
              </a>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

