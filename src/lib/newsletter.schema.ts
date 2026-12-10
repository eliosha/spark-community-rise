import { z } from "zod";

export const subscribeSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").max(255).transform((email) => email.toLowerCase()),
  source: z.enum(["donate", "get-involved"]),
});