import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

const subscribeSchema = z.object({
  email: z.string().trim().email({ message: "Please enter a valid email address" }).max(255),
  source: z.string().trim().max(100).default("website"),
});

function createPublishableClient() {
  const url = process.env['SUPABASE_URL']!;
  const key = process.env['SUPABASE_PUBLISHABLE_KEY']!;
  return createClient<Database>(url, key, {
    auth: { persistSession: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (
          (key.startsWith('sb_publishable_') || key.startsWith('sb_secret_')) &&
          headers.get('Authorization') === `Bearer ${key}`
        ) {
          headers.delete('Authorization');
        }
        headers.set('apikey', key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export const subscribeToNewsletter = createServerFn({ method: "POST" })
  .inputValidator((input) => subscribeSchema.parse(input))
  .handler(async ({ data }) => {
    const supabase = createPublishableClient();
    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert({ email: data.email, source: data.source });

    if (error) {
      if (error.code === '23505') {
        return { success: true, message: "You're already subscribed — thank you!" };
      }
      throw new Error(error.message);
    }

    return { success: true, message: "Thank you for subscribing to TIIF updates!" };
  });
