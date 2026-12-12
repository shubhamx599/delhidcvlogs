import { NextResponse } from "next/server";
import { saveInquiry } from "@/lib/storage";

interface InquiryPayload {
  contactName?: string;
  organization?: string;
  email?: string;
  phone?: string;
  campaignType?: string;
  deliverables?: string[];
  budgetRange?: string;
  timeline?: string;
  brief?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;

    const contactName = (body.contactName ?? "").trim();
    const organization = (body.organization ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const brief = (body.brief ?? "").trim();

    if (!contactName || !organization || !email || !phone || !brief) {
      return NextResponse.json(
        { error: "Please fill in all required fields marked with *." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid work email address." },
        { status: 400 }
      );
    }

    const ticketId = `DC-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const record = {
      ticketId,
      createdAt: new Date().toISOString(),
      contactName,
      organization,
      email,
      phone,
      campaignType: body.campaignType || "General Brand Collaboration",
      deliverables: Array.isArray(body.deliverables) ? body.deliverables : [],
      budgetRange: body.budgetRange || "To be discussed",
      timeline: body.timeline || "Flexible",
      brief,
    };

    await saveInquiry(record);

    // Optional production webhook forwarding (e.g., Discord/Slack/Make/Zapier/Email bridge)
    const webhookUrl = process.env.INQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      }).catch(() => null);
    }

    return NextResponse.json({
      ok: true,
      ticketId,
      message: "Collaboration brief logged successfully.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
