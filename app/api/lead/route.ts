import { NextResponse } from "next/server";

const clean = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export async function POST(request: Request) {
  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  const webhookToken = process.env.N8N_WEBHOOK_TOKEN;

  if (!webhookUrl || !webhookToken) {
    return NextResponse.json(
      { ok: false, error: "Lead webhook is not configured on the server." },
      { status: 500 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const name = clean(body.name);
  const phone = clean(body.phone);
  const email = clean(body.email);

  if (!name || !phone || !email) {
    return NextResponse.json(
      { ok: false, error: "Name, phone, and email are required." },
      { status: 400 },
    );
  }

  const referer = request.headers.get("referer") || "";
  const campaignUrl = clean(body.campaign_url) || referer;

  const payload = {
    name,
    phone,
    email,
    source: clean(body.source) || "Website",
    sub_source: clean(body.sub_source) || "bahriatown-dubai.com",
    utm_campaign: clean(body.utm_campaign),
    campaign_url: campaignUrl,
    project: clean(body.project),
    developer: clean(body.developer) || "BT Holdings (BT Properties)",
    community: clean(body.community) || "Waada, Dubai South",
    property_type: clean(body.property_type),
    key_requirement: clean(body.key_requirement),
    activity_description:
      clean(body.activity_description) || (campaignUrl ? `Lead submitted from ${campaignUrl}` : ""),
  };

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: webhookToken,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      console.error("n8n webhook error:", res.status, errText);
      return NextResponse.json(
        { ok: false, error: "Failed to submit lead to CRM." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("n8n webhook request failed:", err);
    return NextResponse.json(
      { ok: false, error: "Could not reach lead service. Please try again." },
      { status: 502 },
    );
  }
}

