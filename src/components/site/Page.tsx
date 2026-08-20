import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden gradient-hero text-primary-foreground">
      {image ? (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 size-full object-cover opacity-25"
        />
      ) : null}
      <div className="relative mx-auto max-w-4xl px-4 py-20 text-center">
        {eyebrow ? (
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] opacity-80">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">{title}</h1>
        {intro ? <p className="mx-auto mt-5 max-w-2xl text-base opacity-90">{intro}</p> : null}
      </div>
    </section>
  );
}

export function Section({
  children,
  className = "",
  tone = "default",
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "muted" | "sand";
}) {
  const toneClass =
    tone === "muted" ? "bg-muted" : tone === "sand" ? "bg-sand" : "bg-background";
  return (
    <section className={`${toneClass} section-y`}>
      <div className={`mx-auto max-w-6xl px-4 ${className}`}>{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  centered = false,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? (
        <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-2 text-2xl font-bold sm:text-3xl">{title}</h2>
      {lead ? <p className="mt-4 text-muted-foreground">{lead}</p> : null}
    </div>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-3xl space-y-4 text-[15px] leading-relaxed text-muted-foreground [&_strong]:text-foreground">
      {children}
    </div>
  );
}
