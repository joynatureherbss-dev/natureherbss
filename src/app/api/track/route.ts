import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// POST /api/track — record a tracking event
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { sessionId, type, target, value, meta } = body || {};

    if (!sessionId || !type) {
      return NextResponse.json(
        { ok: false, error: "sessionId and type are required" },
        { status: 400 }
      );
    }

    const allowed = [
      "page_view",
      "product_view",
      "scroll_depth",
      "cta_click",
      "section_enter",
      "lead_submit",
      "session_start",
      "add_to_cart",
    ];
    if (!allowed.includes(type)) {
      return NextResponse.json({ ok: false, error: "invalid event type" }, { status: 400 });
    }

    await db.trackingEvent.create({
      data: {
        sessionId: String(sessionId).slice(0, 120),
        type,
        target: target ? String(target).slice(0, 200) : null,
        value: value ? String(value).slice(0, 200) : null,
        meta: meta ? JSON.stringify(meta).slice(0, 2000) : null,
      },
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ ok: false, error: "server error" }, { status: 500 });
  }
}

// GET /api/track — aggregated analytics for the dashboard
export async function GET() {
  try {
    const now = new Date();
    const dayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const [totalEvents, sessions24h, productViews, ctaClicks, leads, scrollDepths, recent] =
      await Promise.all([
        db.trackingEvent.count(),
        db.trackingEvent.findMany({
          where: { type: "session_start", createdAt: { gte: dayAgo } },
          select: { sessionId: true },
          distinct: ["sessionId"],
        }),
        db.trackingEvent.groupBy({
          by: ["target"],
          where: { type: "product_view" },
          _count: { _all: true },
          orderBy: { _count: { target: "desc" } },
        }),
        db.trackingEvent.groupBy({
          by: ["target"],
          where: { type: "cta_click" },
          _count: { _all: true },
          orderBy: { _count: { target: "desc" } },
        }),
        db.lead.count(),
        db.trackingEvent.findMany({
          where: { type: "scroll_depth" },
          select: { value: true, createdAt: true },
        }),
        db.trackingEvent.findMany({
          orderBy: { createdAt: "desc" },
          take: 12,
          select: { type: true, target: true, value: true, createdAt: true },
        }),
      ]);

    // hourly activity for the last 24h
    const hourly: { hour: string; count: number }[] = [];
    for (let i = 23; i >= 0; i--) {
      const start = new Date(now.getTime() - i * 60 * 60 * 1000);
      const end = new Date(start.getTime() + 60 * 60 * 1000);
      const count = await db.trackingEvent.count({
        where: { createdAt: { gte: start, lt: end } },
      });
      hourly.push({ hour: `${start.getHours().toString().padStart(2, "0")}:00`, count });
    }

    const avgScroll =
      scrollDepths.length > 0
        ? Math.round(
            scrollDepths.reduce((acc, e) => acc + (parseInt(e.value || "0", 10) || 0), 0) /
              scrollDepths.length
          )
        : 0;

    return NextResponse.json({
      ok: true,
      data: {
        totalEvents,
        sessions24h: sessions24h.length,
        leads,
        avgScroll,
        productViews: productViews.map((p) => ({
          target: p.target,
          count: p._count._all,
        })),
        ctaClicks: ctaClicks.map((c) => ({ target: c.target, count: c._count._all })),
        hourly,
        recent,
      },
    });
  } catch (e) {
    return NextResponse.json({ ok: false, error: "server error" }, { status: 500 });
  }
}
