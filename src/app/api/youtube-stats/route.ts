import { NextResponse } from "next/server";

const MAIN_CHANNEL_ID = "UCBKnigmMgazD1ucuDuUNUfw";

export async function GET() {
  const apiKey = process.env.YOUTUBE_API_KEY;

  if (!apiKey) {
    return NextResponse.json({
      source: "verified-snapshot-dec-2026",
      channels: {
        main: {
          title: "DELHI DC VLOGS",
          handle: "@DelhiDcVlogs",
          subscribers: 452000,
          views: 136538794,
          videos: 2628,
        },
        journey: {
          title: "Danish Journey",
          handle: "@Danishjourney05",
          subscribers: 35200,
          views: 16659258,
          videos: 706,
        },
      },
    });
  }

  try {
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/channels?part=statistics,snippet&id=${MAIN_CHANNEL_ID}&key=${apiKey}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) {
      throw new Error("YouTube API request failed");
    }
    const json = await res.json();
    const item = json.items?.[0];
    return NextResponse.json({
      source: "youtube-data-api-v3",
      main: item?.statistics ?? null,
    });
  } catch {
    return NextResponse.json(
      { source: "fallback-on-error", error: "Could not sync live YouTube stats." },
      { status: 200 }
    );
  }
}
