import React from "react";
import { notFound } from "next/navigation";
import { GO_LINKS } from "@/data/links";
import { incrementClickCount } from "@/lib/storage";
import { GoRedirectCard } from "@/components/GoRedirectCard";

export const dynamic = "force-dynamic";

export default async function GoSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const config = GO_LINKS[slug];

  if (!config) {
    notFound();
  }

  const clicks = await incrementClickCount(slug);
  const totalClicks = clicks[slug] ?? 1;

  return (
    <div className="bg-carbon-grid min-h-[75vh] px-4 py-16 flex items-center">
      <GoRedirectCard config={config} totalClicks={totalClicks} />
    </div>
  );
}
