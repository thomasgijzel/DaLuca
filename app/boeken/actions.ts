"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

const schema = z.object({
  datum: z.string().min(1, "Kies een datum"),
  type: z.string().min(1, "Kies het type feest"),
  locatie: z.string().trim().min(2, "Vul een plaats of locatie in"),
  gasten: z.coerce.number().int().min(1, "Hoeveel gasten ongeveer?").max(5000),
  pakket: z.string().optional(),
  naam: z.string().trim().min(2, "Vul je naam in"),
  email: z.email("Vul een geldig e-mailadres in"),
  telefoon: z.string().trim().optional(),
  bericht: z.string().max(2000).optional(),
  website: z.string().max(0).optional(), // honeypot
});

export type BookingState = { errors?: Record<string, string[] | undefined>; message?: string };

export async function submitBooking(_: BookingState, formData: FormData): Promise<BookingState> {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { errors: z.flattenError(parsed.error).fieldErrors, message: "Controleer de gemarkeerde velden." };
  }
  if (parsed.data.website) redirect("/boeken/bedankt"); // silently drop bots

  // TODO: send via Resend (notification to Rick + confirmation to client) and store in CRM.
  // e.g. await resend.emails.send({ from: "boekingen@rickdaluca.nl", to: site.email, ... })
  console.info("[booking]", { ...parsed.data, email: "<redacted>", telefoon: "<redacted>" });

  redirect("/boeken/bedankt");
}
