import { site } from "@/content/site";

export type Booking = {
  datum: string;
  type: string;
  locatie: string;
  gasten: number;
  pakket?: string;
  naam: string;
  email: string;
  telefoon?: string;
  bericht?: string;
};

/**
 * Environment (Vercel → Settings → Environment Variables):
 * - RESEND_API_KEY  required
 * - BOOKING_FROM    sender; default "Rick Daluca <aanvraag@rickdaluca.nl>" (needs the verified domain).
 *                   Before the domain is verified, use "Rick Daluca <onboarding@resend.dev>".
 * - BOOKING_TO      who receives requests; default site.email. With onboarding@resend.dev Resend only
 *                   delivers to the address of the Resend account itself.
 * With a resend.dev sender no confirmation goes to the client (Resend would refuse it).
 */
const FROM = process.env.BOOKING_FROM || "Rick Daluca <aanvraag@rickdaluca.nl>";
const TO = process.env.BOOKING_TO || site.email;
const testSender = /@resend\.dev>?$/i.test(FROM);

const dateNl = (iso: string) => {
  const d = new Date(`${iso}T12:00:00`);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Amsterdam" });
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function rows(b: Booking): [string, string][] {
  return [
    ["Datum", dateNl(b.datum)],
    ["Type feest", b.type],
    ["Pakket", b.pakket || "Weet ik nog niet"],
    ["Locatie", b.locatie],
    ["Gasten", `±${b.gasten}`],
    ["Naam", b.naam],
    ["E-mail", b.email],
    ["Telefoon", b.telefoon || "—"],
    ["Bericht", b.bericht || "—"],
  ];
}

export function bookingText(b: Booking) {
  return rows(b).map(([k, v]) => `${k}: ${v}`).join("\n");
}

function layout(title: string, intro: string, table: [string, string][], footer: string) {
  const tr = table
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 0;color:#8a867e;font-size:13px;width:110px;vertical-align:top">${esc(k)}</td><td style="padding:10px 0;color:#f5f2ea;font-size:15px;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("");
  return `<!doctype html><html lang="nl"><body style="margin:0;background:#0a0a09;font-family:Inter,Segoe UI,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a09;padding:32px 16px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#111110;border:1px solid #262523;border-radius:16px;padding:32px">
<tr><td style="color:#ccb06a;font-size:13px;letter-spacing:4px;text-transform:uppercase">Rick Daluca</td></tr>
<tr><td style="padding-top:16px;color:#f5f2ea;font-size:24px;line-height:1.3">${esc(title)}</td></tr>
<tr><td style="padding-top:12px;color:#b4afa6;font-size:15px;line-height:1.6">${intro}</td></tr>
<tr><td style="padding-top:20px;border-bottom:1px solid #262523"></td></tr>
<tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${tr}</table></td></tr>
<tr><td style="padding-top:20px;color:#8a867e;font-size:13px;line-height:1.6">${footer}</td></tr>
</table></td></tr></table></body></html>`;
}

async function send(payload: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

/** Sends the request to Rick (reply goes straight to the client) and, with a real domain, a confirmation to the client. */
export async function sendBookingEmails(b: Booking) {
  if (!process.env.RESEND_API_KEY) throw new Error("RESEND_API_KEY ontbreekt");

  await send({
    from: FROM,
    to: [TO],
    reply_to: b.email,
    subject: `Aanvraag: ${b.type} op ${dateNl(b.datum)} (${b.naam})`,
    text: `Nieuwe aanvraag via de website.\n\n${bookingText(b)}\n\nBeantwoord deze mail om direct te reageren aan ${b.naam}.`,
    html: layout(
      "Nieuwe aanvraag",
      `${esc(b.naam)} wil je boeken. Druk op <strong style="color:#f5f2ea">Beantwoorden</strong> om direct te reageren.`,
      rows(b),
      "Verstuurd via het aanvraagformulier op rickdaluca.nl.",
    ),
  });

  if (testSender) return;

  // Confirmation is a courtesy: a failure here must not lose the request, which already reached Rick.
  try {
    await send({
      from: FROM,
      to: [b.email],
      reply_to: site.email,
      subject: "Je aanvraag is binnen | Rick Daluca",
      text: `Hoi ${b.naam},\n\nBedankt voor je aanvraag, hij is binnen. ${site.responseTime}.\n\n${bookingText(b)}\n\nKlopt er iets niet of wil je iets toevoegen? Beantwoord gewoon deze mail.\n\nRick Daluca`,
      html: layout(
        `Bedankt, ${b.naam.split(" ")[0]}!`,
        `Je aanvraag is binnen. ${esc(site.responseTime)}. Klopt er iets niet of wil je iets toevoegen? Beantwoord gewoon deze mail.`,
        rows(b).filter(([k]) => !["Naam", "E-mail", "Telefoon"].includes(k)),
        "Rick Daluca · Allround DJ &amp; producer",
      ),
    });
  } catch (e) {
    console.error("[booking] bevestiging aan klant mislukt", e);
  }
}
