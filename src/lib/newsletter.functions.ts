import { createServerFn } from "@tanstack/react-start";
import { subscribeSchema } from "./newsletter.schema";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

function createPublishableClient(url: string, key: string) {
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
    const url = process.env['SUPABASE_URL'];
    const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
    if (!url || !key) throw new Error("Newsletter signup is temporarily unavailable. Please try again later.");
    const supabase = createPublishableClient(url, key);
    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert({ email: data.email, source: data.source });

    if (error) {
      if (error.code === '23505') {
        return { success: true, message: "You're already subscribed — thank you!" };
      }
      throw new Error("We couldn't save your signup. Please try again later.");
    }

    return { success: true, message: "Thank you for subscribing to TIIF updates!" };
  });
