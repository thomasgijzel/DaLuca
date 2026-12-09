"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { eventTypes, site } from "@/content/site";
import { bookingText, sendBookingEmails } from "@/lib/booking-email";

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

export type BookingState = {
  errors?: Record<string, string[] | undefined>;
  message?: string;
  /** Set when sending failed: a ready-made mail to Rick, so the request is never lost. */
  mailto?: string;
};

export async function submitBooking(_: BookingState, formData: FormData): Promise<BookingState> {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { errors: z.flattenError(parsed.error).fieldErrors, message: "Controleer de gemarkeerde velden." };
  }
  const { website, ...data } = parsed.data;
  const booking = { ...data, type: eventTypes.find((t) => t.value === data.type)?.label ?? data.type };
  if (website) redirect("/boeken/bedankt"); // silently drop bots

  try {
    await sendBookingEmails(booking);
  } catch (e) {
    console.error("[booking] verzenden mislukt", e);
    const subject = `Aanvraag: ${booking.type} (${booking.naam})`;
    return {
      message: "Je aanvraag kon niet automatisch worden verstuurd. Stuur hem met één klik per mail, alles staat er al in.",
      mailto: `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bookingText(booking))}`,
    };
  }

  redirect("/boeken/bedankt");
}
