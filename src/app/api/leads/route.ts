import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// POST /api/leads — capture a lead / order enquiry
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { sessionId, name, email, phone, product, message } = body || {};

    if (!name || !email || !product) {
      return NextResponse.json(
        { ok: false, error: "name, email and product are required" },
        { status: 400 }
      );
    }

    const lead = await db.lead.create({
      data: {
        sessionId: String(sessionId || "anon").slice(0, 120),
        name: String(name).slice(0, 120),
        email: String(email).slice(0, 200),
        phone: phone ? String(phone).slice(0, 40) : null,
        product: String(product).slice(0, 120),
        message: message ? String(message).slice(0, 1000) : null,
      },
    });

    // also record a tracking event
    await db.trackingEvent.create({
      data: {
        sessionId: String(sessionId || "anon").slice(0, 120),
        type: "lead_submit",
        target: String(product).slice(0, 120),
        value: String(email).slice(0, 200),
      },
    });

    return NextResponse.json({ ok: true, id: lead.id });
  } catch (e) {
    return NextResponse.json({ ok: false, error: "server error" }, { status: 500 });
  }
}
