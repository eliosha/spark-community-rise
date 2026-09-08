import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Mail, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { subscribeToNewsletter } from "@/lib/newsletter.functions";

export function NewsletterSignup({
  source,
  heading = "Stay updated",
  description = "Get field updates, stories of change, and opportunities to support TIIF's work.",
}: {
  source: string;
  heading?: string;
  description?: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const subscribe = useServerFn(subscribeToNewsletter);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    try {
      const result = await subscribe({ data: { email, source } });
      setStatus("success");
      setMessage(result.message);
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <div className="rounded-xl border border-border bg-card p-7 shadow-soft">
      <div className="flex items-start gap-4">
        <span className="grid size-11 place-items-center rounded-lg bg-secondary text-primary shrink-0">
          <Mail className="size-5" />
        </span>
        <div>
          <h3 className="font-display text-lg font-bold text-primary">{heading}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
      </div>

      {status === "success" ? (
        <div className="mt-5 flex items-center gap-2 rounded-lg bg-secondary p-4 text-sm text-secondary-foreground">
          <CheckCircle className="size-5 text-primary shrink-0" />
          {message}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            maxLength={255}
            className="flex-1"
            aria-label="Email address"
          />
          <Button type="submit" disabled={status === "loading"}>
            {status === "loading" ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Subscribing...
              </>
            ) : (
              "Subscribe"
            )}
          </Button>
        </form>
      )}

      {status === "error" ? (
        <p className="mt-3 text-sm text-red-600">{message}</p>
      ) : null}

      <p className="mt-3 text-xs text-muted-foreground">
        We respect your privacy. Unsubscribe anytime.
      </p>
    </div>
  );
}
