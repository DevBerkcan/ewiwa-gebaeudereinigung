import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().optional(),
  email: z.string().email(),
  objektart: z.string().min(1),
  message: z.string().optional(),
});

/**
 * Lead-Endpoint (Stub). In Produktion an Mailversand/CRM anbinden:
 * - z. B. Resend/Postmark für Benachrichtigung an CONTACT_INBOX
 * - oder LEAD_WEBHOOK_URL (CRM) per fetch befüllen
 */
export async function POST(req: Request) {
  try {
    const json = await req.json();
    const data = schema.parse(json);

    const webhook = process.env.LEAD_WEBHOOK_URL;
    if (webhook) {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "ewiwa.de", ts: Date.now() }),
      }).catch(() => null);
    } else {
      // Fallback: serverseitig protokollieren
      console.info("[EWIWA Lead]", data);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }
}
