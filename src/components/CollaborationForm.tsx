"use client";

import React, { useState } from "react";
import { CheckCircle2, Copy, Mail, Send, AlertCircle } from "lucide-react";
import { CREATOR_PROFILE } from "@/data/profile";

const DELIVERABLE_OPTIONS = [
  "Dedicated YouTube Review",
  "Instagram Reel (@dc_vlogss)",
  "YouTube Shorts Cutdown",
  "Dealership Visit & Promo",
  "Mod Build Integration",
  "Launch Event Coverage",
];

const BUDGET_RANGES = [
  "₹15,000 – ₹35,000 (Local / Single Reel)",
  "₹35,000 – ₹75,000 (YT + IG Combo)",
  "₹75,000 – ₹1,50,000 (Dedicated Campaign)",
  "₹1,50,000+ / Multi-Month Retainer",
  "Product Barter + Production Fee / Discuss",
];

interface CollaborationFormProps {
  initialType?: string;
}

export function CollaborationForm({ initialType }: CollaborationFormProps) {
  const [contactName, setContactName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [campaignType, setCampaignType] = useState(
    initialType === "dealership"
      ? "Dealership Festive / Offer Promo"
      : initialType === "mod"
        ? "Custom Build / Aftermarket Integration"
        : "Bike / Scooter / EV Launch Review"
  );
  const [deliverables, setDeliverables] = useState<string[]>([
    "Dedicated YouTube Review",
    "Instagram Reel (@dc_vlogss)",
  ]);
  const [budgetRange, setBudgetRange] = useState(BUDGET_RANGES[1]);
  const [timeline, setTimeline] = useState("Within 2 Weeks");
  const [brief, setBrief] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const toggleDeliverable = (item: string) => {
    setDeliverables((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const formattedMailBody = `Hi Danish / DELHI DC VLOGS Team,%0D%0A%0D%0AContact: ${encodeURIComponent(
    contactName
  )} (${encodeURIComponent(organization)})%0D%0APhone/WhatsApp: ${encodeURIComponent(
    phone
  )}%0D%0ACampaign Type: ${encodeURIComponent(
    campaignType
  )}%0D%0ADeliverables: ${encodeURIComponent(
    deliverables.join(", ")
  )}%0D%0ABudget: ${encodeURIComponent(
    budgetRange
  )}%0D%0ATimeline: ${encodeURIComponent(
    timeline
  )}%0D%0A%0D%0ABrief:%0D%0A${encodeURIComponent(brief)}`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contactName,
          organization,
          email,
          phone,
          campaignType,
          deliverables,
          budgetRange,
          timeline,
          brief,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please check all required fields.");
        return;
      }
      setTicketId(data.ticketId);
    } catch {
      setError("Network error while submitting. You can also send directly via email below.");
    } finally {
      setSubmitting(false);
    }
  }

  const handleCopySummary = async () => {
    const plain = `Campaign Inquiry for Danish Ansari (DELHI DC VLOGS)
Contact: ${contactName} | ${organization}
Email: ${email} | Phone: ${phone}
Type: ${campaignType}
Deliverables: ${deliverables.join(", ")}
Budget: ${budgetRange} | Timeline: ${timeline}
Brief: ${brief}`;
    await navigator.clipboard.writeText(plain);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (ticketId) {
    return (
      <div className="rounded-3xl border border-emerald-500/40 bg-emerald-500/10 p-8 space-y-5">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="h-8 w-8 text-emerald-400" />
          <div>
            <div className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-emerald-300">
              Inquiry Logged · Reference #{ticketId}
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
              Campaign Brief Received!
            </h3>
          </div>
        </div>
        <p className="text-sm leading-relaxed text-slate-200">
          Thank you, <strong>{contactName}</strong>. Your inquiry for{" "}
          <strong>{organization}</strong> has been logged under ticket{" "}
          <code className="rounded bg-black/40 px-2 py-0.5 text-[#FACC15]">
            {ticketId}
          </code>
          . For urgent launch dates, you can also fire off a direct email copy to{" "}
          <span className="text-[#FACC15]">{CREATOR_PROFILE.primaryEmail}</span>.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${CREATOR_PROFILE.primaryEmail}?subject=${encodeURIComponent(
              `[Collab #${ticketId}] ${organization} × DELHI DC VLOGS`
            )}&body=${formattedMailBody}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-5 py-3 text-xs font-bold text-[#090B0E] hover:bg-amber-300"
          >
            <Mail className="h-4 w-4" />
            Send Email Copy to {CREATOR_PROFILE.primaryEmail}
          </a>
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs font-semibold text-white hover:bg-white/20"
          >
            <Copy className="h-4 w-4" />
            {copied ? "Copied Brief!" : "Copy Brief Text"}
          </button>
          <button
            type="button"
            onClick={() => setTicketId(null)}
            className="rounded-xl px-4 py-3 text-xs font-medium text-slate-300 hover:text-white"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-white/10 bg-[#11141B] p-6 sm:p-8 space-y-6"
    >
      <div>
        <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-[#FACC15]">
          Direct Campaign Desk
        </span>
        <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
          Book a Shoot, Review or Sponsorship
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Ideal for OEMs, EV startups, riding gear labels, aftermarket parts brands, and Delhi-NCR dealerships.
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3.5 text-sm text-red-200">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Your Name *
          </label>
          <input
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="e.g., Rahul Sharma"
            className="w-full rounded-xl border border-white/15 bg-[#090B0E] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#FACC15] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Brand / Agency / Dealership *
          </label>
          <input
            type="text"
            required
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="e.g., Suzuki Dealership / DSG India / PR Agency"
            className="w-full rounded-xl border border-white/15 bg-[#090B0E] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#FACC15] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Work Email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="marketing@brand.in"
            className="w-full rounded-xl border border-white/15 bg-[#090B0E] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#FACC15] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Phone / WhatsApp Number *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-xl border border-white/15 bg-[#090B0E] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#FACC15] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Campaign Focus
          </label>
          <select
            value={campaignType}
            onChange={(e) => setCampaignType(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#090B0E] px-3.5 py-3 text-sm text-white focus:border-[#FACC15] focus:outline-none"
          >
            <option>Bike / Scooter / EV Launch Review</option>
            <option>Dealership Festive / Offer Promo</option>
            <option>Custom Build / Aftermarket Integration</option>
            <option>Riding Gear / Tech Review</option>
            <option>National Launch Event / Press Ride</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Estimated Budget
          </label>
          <select
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#090B0E] px-3.5 py-3 text-sm text-white focus:border-[#FACC15] focus:outline-none"
          >
            {BUDGET_RANGES.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Target Timeline
          </label>
          <select
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#090B0E] px-3.5 py-3 text-sm text-white focus:border-[#FACC15] focus:outline-none"
          >
            <option>Urgent (This Week)</option>
            <option>Within 2 Weeks</option>
            <option>This Month</option>
            <option>Next Quarter / Long-Term</option>
          </select>
        </div>
      </div>

      <div>
        <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300">
          Deliverables Needed
        </span>
        <div className="flex flex-wrap gap-2">
          {DELIVERABLE_OPTIONS.map((item) => {
            const active = deliverables.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleDeliverable(item)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-[#FACC15] text-[#090B0E]"
                    : "border border-white/15 bg-[#090B0E] text-slate-300 hover:border-white/30"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
          Vehicle / Product / Campaign Brief *
        </label>
        <textarea
          required
          rows={4}
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder="Tell Danish about your upcoming launch, showroom location in Delhi NCR, mod product, or event dates..."
          className="w-full rounded-xl border border-white/15 bg-[#090B0E] p-4 text-sm text-white placeholder:text-slate-500 focus:border-[#FACC15] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-6 py-4 text-sm font-bold text-[#090B0E] shadow-lg shadow-amber-400/20 transition-all hover:bg-amber-300 disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {submitting ? "Submitting Brief..." : "Submit Brand Collaboration Inquiry"}
      </button>
    </form>
  );
}
