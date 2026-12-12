export type ReviewCategory =
  | "Bike Reviews"
  | "Electric Vehicles"
  | "Modifications"
  | "Endurance Rides"
  | "Gear & Cars";

export interface ContentItem {
  id: string;
  title: string;
  brand: string;
  category: ReviewCategory;
  platform: "YouTube Video" | "Instagram Reel" | "YouTube Series";
  metricBadge: string;
  dateLabel: string;
  summary: string;
  youtubeId?: string;
  externalUrl: string;
  fallbackImage: string;
}

export const CONTENT_ARCHIVE: ContentItem[] = [
  {
    id: "mission-rhino-ep5",
    title: "Mission Rhino Ep.5: Kolkata Used Tyre Market & Dominar 400 Recovery",
    brand: "Bajaj",
    category: "Endurance Rides",
    platform: "YouTube Video",
    metricBadge: "3.3K+ views · Dec 2026",
    dateLabel: "Dec 9, 2026",
    summary:
      "800KM+ Delhi-to-West Bengal expedition on Black Panther (Xtreme 125R) to recover Danish's Dominar 400 'Rhino' after 4 years and source fresh tyres in Kolkata.",
    youtubeId: "BvGREtgIcLE",
    externalUrl: "https://www.youtube.com/watch?v=BvGREtgIcLE",
    fallbackImage: "/images/garage-rhino-dominar.jpg",
  },
  {
    id: "hjg-fog-lamp-dec26",
    title: "Best HJG Universal LED Fog Lamp Installed (Royal Enfield & Bikes)",
    brand: "Royal Enfield",
    category: "Modifications",
    platform: "YouTube Video",
    metricBadge: "Latest Mod Guide · Dec 2026",
    dateLabel: "Dec 8, 2026",
    summary:
      "Hands-on universal LED fog lamp installation shot at Gaurav Sticker Point (Kalkaji, New Delhi) with real night visibility testing.",
    youtubeId: "nHu3YLDdHQ4",
    externalUrl: "https://www.youtube.com/watch?v=nHu3YLDdHQ4",
    fallbackImage: "/images/hero-black-panther.jpg",
  },
  {
    id: "splendor-2021-flagship",
    title: "2021 Modified Hero Splendor Plus BS6 — Complete Build Showcase",
    brand: "Hero",
    category: "Modifications",
    platform: "YouTube Video",
    metricBadge: "2.3M+ Views (#1 Most Popular)",
    dateLabel: "Channel Flagship",
    summary:
      "DELHI DC VLOGS's most-watched build showcase covering full visual & practical Splendor BS6 upgrades that built a 452K+ subscriber community.",
    youtubeId: "INhOih18u_Y",
    externalUrl: "https://www.youtube.com/watch?v=INhOih18u_Y",
    fallbackImage: "/images/garage-splendor-custom.jpg",
  },
  {
    id: "harsil-100cc-ride",
    title: "Delhi to Harsil Valley on 100cc Motorcycle — Mountain Endurance",
    brand: "Hero",
    category: "Endurance Rides",
    platform: "YouTube Video",
    metricBadge: "Channel Trailer Feature",
    dateLabel: "Featured Ride",
    summary:
      "Proving budget 100cc motorcycles belong in the Himalayas with full camera kit, riding gear breakdown, and mountain road storytelling.",
    youtubeId: "tbdG1CC0FPs",
    externalUrl: "https://www.youtube.com/watch?v=tbdG1CC0FPs",
    fallbackImage: "/images/garage-rhino-dominar.jpg",
  },
  {
    id: "re-hunter-2026",
    title: "2026 Royal Enfield Hunter 350 Launch (Moonshot White & Tarmac Black)",
    brand: "Royal Enfield",
    category: "Bike Reviews",
    platform: "Instagram Reel",
    metricBadge: "138K+ Likes · Viral Reel",
    dateLabel: "Apr 4, 2026",
    summary:
      "Fast-paced launch showcase highlighting the fresh Moonshot White, Mumbai Yellow, and Tarmac Black colourways.",
    externalUrl: "https://www.instagram.com/dc_vlogss/reel/DWtRMYVyAf8/",
    fallbackImage: "/images/rider-highway-profile.jpg",
  },
  {
    id: "yamaha-fzs-hybrid",
    title: "Yamaha FZ-S Hybrid — Tech-Loaded Mileage & First Impression",
    brand: "Yamaha",
    category: "Bike Reviews",
    platform: "Instagram Reel",
    metricBadge: "9.6K+ Likes · 109 Comments",
    dateLabel: "Nov 19, 2026",
    summary:
      "Quick-cut vertical breakdown of Yamaha's hybrid tech updates, urban ride feel, and daily mileage appeal.",
    externalUrl: "https://www.instagram.com/dc_vlogss/reel/Df87QRKBRyJ/",
    fallbackImage: "/images/hero-black-panther.jpg",
  },
  {
    id: "oben-rorr-evo",
    title: "Oben Rorr EVO Electric Motorcycle Off-Road Torque Test",
    brand: "Oben Electric",
    category: "Electric Vehicles",
    platform: "Instagram Reel",
    metricBadge: "Off-Road EV Test · Nov 2026",
    dateLabel: "Nov 26, 2026",
    summary:
      "Taking the Oben Rorr EVO off-road to test instant electric torque, suspension compliance, and real-world trail traction.",
    externalUrl: "https://www.instagram.com/dc_vlogss/reel/DgNKFAxh9uN/",
    fallbackImage: "/images/garage-rhino-dominar.jpg",
  },
  {
    id: "suzuki-e-access-promo",
    title: "Suzuki e-ACCESS Festive Offer & Dealer Delivery Highlight",
    brand: "Suzuki",
    category: "Electric Vehicles",
    platform: "Instagram Reel",
    metricBadge: "Rohan Suzuki · NCR Promo",
    dateLabel: "Nov 27, 2026",
    summary:
      "Showroom festive campaign highlighting ₹1,40,200 festive pricing and ₹10,000 cashback offers in New Delhi.",
    externalUrl: "https://www.instagram.com/dc_vlogss/reel/DgPPu02Bl5I/",
    fallbackImage: "/images/creator-gear-flatlay.jpg",
  },
  {
    id: "mg-hector-tomahawk-ev",
    title: "MG Hector Tomahawk EV — Battery, 517km Range & V2H Specs",
    brand: "MG Motor",
    category: "Gear & Cars",
    platform: "Instagram Reel",
    metricBadge: "MG Event Mumbai 26",
    dateLabel: "Aug 27, 2026",
    summary:
      "4-wheeler EV launch breakdown covering 517 km claimed range, V2H charging tech, and ₹13.99L BaaS / ₹19.49L pricing.",
    externalUrl: "https://www.instagram.com/dc_vlogss/reel/DcipduTS2M7/",
    fallbackImage: "/images/rider-highway-profile.jpg",
  },
  {
    id: "dsg-gpx9-boots",
    title: "DSG GPX-9 Motorcycle Riding Boots — Detailed Gear Breakdown",
    brand: "DSG India",
    category: "Gear & Cars",
    platform: "Instagram Reel",
    metricBadge: "532 Likes · Gear Review",
    dateLabel: "Nov 27, 2026",
    summary:
      "Close-up safety, comfort, and ankle-protection review of the DSG GPX-9 track/touring boots.",
    externalUrl: "https://www.instagram.com/dc_vlogss/reel/DgRUSKUN1da/",
    fallbackImage: "/images/creator-gear-flatlay.jpg",
  },
  {
    id: "honda-rebel-300",
    title: "2027 Honda Rebel 300 E-Clutch Showcase (₹2,62,000 Ex-Showroom)",
    brand: "Honda",
    category: "Bike Reviews",
    platform: "Instagram Reel",
    metricBadge: "1.1K+ Likes · Collab Reel",
    dateLabel: "Nov 10, 2026",
    summary:
      "Highlighting smooth E-Clutch gear-shift tech and cruiser stance in a joint dc_vlogss × danishjourney05 reel.",
    externalUrl: "https://www.instagram.com/dc_vlogss/reel/Dfjyjg9ulBR/",
    fallbackImage: "/images/garage-splendor-custom.jpg",
  },
  {
    id: "radeon-vs-splendor",
    title: "TVS Radeon 110 LED vs Hero Splendor+ XTEC Comparison",
    brand: "TVS",
    category: "Bike Reviews",
    platform: "Instagram Reel",
    metricBadge: "13.3K+ Likes Collab + Full YT",
    dateLabel: "Nov 15, 2026",
    summary:
      "Head-to-head commuter comparison evaluating mileage, LED headlight throw, comfort, and daily value.",
    externalUrl: "https://www.instagram.com/danishjourney05/reel/DfyqtIFt1c4/",
    fallbackImage: "/images/hero-black-panther.jpg",
  },
];

export interface ExpeditionRoute {
  id: string;
  route: string;
  machine: string;
  episodes: string;
  yearTag: string;
  highlight: string;
}

export const ENDURANCE_EXPEDITIONS: ExpeditionRoute[] = [
  {
    id: "ladakh-100cc",
    route: "Delhi → Leh Ladakh",
    machine: "100cc Splendor & Hero Xtreme 125R",
    episodes: "21 + 10 Videos (2 Series)",
    yearTag: "2026 & Classic",
    highlight: "High-altitude passes conquered on commuter-displacement machines.",
  },
  {
    id: "spiti-winter",
    route: "Delhi → Extreme Spiti Valley",
    machine: "Hero Xtreme 125R / Tourers",
    episodes: "14 + 10 Videos",
    yearTag: "Winter Series",
    highlight: "Sub-zero snow-line rides testing cold-start & gear durability.",
  },
  {
    id: "mission-rhino",
    route: "Delhi → West Bengal / Kolkata",
    machine: "Hero Xtreme 125R & Bajaj Dominar 400",
    episodes: "800KM+ Day-1 (5+ Episodes)",
    yearTag: "Dec 2026 Active",
    highlight: "Endurance cross-country run to bring Dominar 'Rhino' back home.",
  },
  {
    id: "delhi-mumbai",
    route: "Delhi → Mumbai Non-Stop Solo",
    machine: "Hero Xtreme 125R (Black Panther)",
    episodes: "270K+ Views Solo Run",
    yearTag: "Endurance Test",
    highlight: "Highway stamina & heat-management benchmark test.",
  },
  {
    id: "nepal-kailash",
    route: "Delhi → Nepal & Aadi Kailash / Kedarnath",
    machine: "Commuter & Touring Fleet",
    episodes: "17 + 8 + 12 Videos",
    yearTag: "Cross-Border & Peaks",
    highlight: "Sacred Himalayan circuits and international border riding vlogs.",
  },
];
