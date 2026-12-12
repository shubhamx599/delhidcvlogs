export interface SocialPlatform {
  id: string;
  name: string;
  handle: string;
  url: string;
  metricLabel: string;
  metricValue: string;
  secondaryMetric: string;
  verified: boolean;
  joined?: string;
  focus: string;
}

export const CREATOR_PROFILE = {
  fullName: "Danish Ansari",
  displayName: "Danish",
  brandName: "DELHI DC VLOGS",
  secondaryBrand: "Danish Journey",
  primaryHandle: "@dc_vlogss",
  location: "Delhi / Delhi NCR, India",
  taglines: [
    "Rider. Reviewer. Modifier.",
    "RIDE HARD RIDE SAFE",
  ],
  safetyMotto: "Ride safe, please wear a helmet while riding.",
  activeSince: "July 9, 2012",
  yearsActive: "14+",
  combinedFollowers: "634K+",
  combinedYoutubeViews: "153M+",
  totalVideos: "3,334+",
  primaryEmail: "riderdelhidc@gmail.com",
  secondaryEmail: "danishjourney05@gmail.com",
  bioSummary:
    "Delhi-based automotive creator, moto-vlogger, and custom build specialist testing India's everyday commuters, performance motorcycles, electric two-wheelers, and extreme Himalayan endurance routes since 2012.",
  languages: ["Hinglish", "Hindi", "English"],
  storyHighlights: [
    "Pune/Mumbai Event 26",
    "Simple Energy 26",
    "Ather Event 26",
    "MG Event Mumbai 26",
    "TVS Bangalore 2026",
    "Avore Launch",
    "Bel-La-Monde",
    "2026 Ladakh",
    "Oben Electric",
    "OG Scrambler",
  ],
};

export const SOCIAL_PLATFORMS: SocialPlatform[] = [
  {
    id: "youtube-main",
    name: "YouTube — Main Channel",
    handle: "@DelhiDcVlogs",
    url: "https://www.youtube.com/@DelhiDcVlogs",
    metricLabel: "Subscribers",
    metricValue: "452K",
    secondaryMetric: "136.5M+ views · 2,628 videos",
    verified: true,
    joined: "Jul 9, 2012",
    focus: "Latest bike & EV launches, in-depth technical reviews, mileage tests, and viral Splendor/bike modifications.",
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@dc_vlogss",
    url: "https://www.instagram.com/dc_vlogss",
    metricLabel: "Followers",
    metricValue: "132K",
    secondaryMetric: "2,787 posts · Reels up to 138K+ likes",
    verified: true,
    focus: "High-impact vertical launch reels, gear reviews, dealership festive offers, and OEM event highlights.",
  },
  {
    id: "youtube-journey",
    name: "YouTube — Touring & Builds",
    handle: "@Danishjourney05",
    url: "https://www.youtube.com/@Danishjourney05",
    metricLabel: "Subscribers",
    metricValue: "35.2K",
    secondaryMetric: "16.65M+ views · 706 videos",
    verified: true,
    joined: "Sep 19, 2023",
    focus: "Long-distance solo rides (Ladakh, Spiti, Mumbai, Kolkata), Black Panther Xtreme 125R & Rhino Dominar 400 series.",
  },
  {
    id: "threads",
    name: "Threads",
    handle: "@dc_vlogss",
    url: "https://www.threads.com/@dc_vlogss",
    metricLabel: "Followers",
    metricValue: "15.2K",
    secondaryMetric: "333 threads posted",
    verified: true,
    focus: "Quick rider community updates, launch reactions, and daily road snapshots.",
  },
];

export const OTHER_SOCIALS = [
  {
    name: "Facebook",
    handle: "Danish Ansari / DC Vlogs",
    url: "https://www.facebook.com/share/1DiTbC2wsP/?mibextid=wwXIfr",
  },
  {
    name: "Snapchat",
    handle: "dc_vlogss",
    url: "https://snapchat.com/t/bD0tvRVU",
  },
];

export const BRANDS_AND_EVENTS = [
  { name: "Royal Enfield", context: "2026 Hunter 350 & Classic Launches" },
  { name: "WD-40", context: "Active Bio Maintenance Campaign" },
  { name: "MG Motor India", context: "MG Hector Tomahawk EV Coverage" },
  { name: "DSG India", context: "GPX-9 Boots, Gloves & Riding Pants" },
  { name: "Suzuki India", context: "e-ACCESS & Dealership Festive Promos" },
  { name: "Hero MotoCorp", context: "Xtreme 125R, Splendor+ XTEC, HF Deluxe" },
  { name: "TVS Motor", context: "TVS Bangalore 2026, Raider & Radeon" },
  { name: "Ather Energy", context: "Ather Event 2026 & EV Coverage" },
  { name: "Simple Energy", context: "Simple One Event 2026" },
  { name: "Oben Electric", context: "Oben Rorr EVO Off-Road Review" },
  { name: "Yamaha India", context: "FZ-S Hybrid & RXG 135 Restore" },
  { name: "Honda Two-Wheelers", context: "2027 Rebel 300 E-Clutch & ADV 160" },
  { name: "Bajaj Auto", context: "Dominar 400 Rhino & Pulsar N160" },
  { name: "Steelbird & Solace", context: "Helmets & Touring Gear" },
];

export const COLLAB_SERVICES = [
  {
    id: "dedicated-review",
    title: "Dedicated Bike, Scooter & EV Review",
    deliverables: "10–15 min YouTube walkaround + real-world mileage/ride test + Instagram Reel cutdown",
    idealFor: "2W/4W OEMs, EV startups, and new model launches",
  },
  {
    id: "dealership-promo",
    title: "Dealership Festive & Offer Showcase",
    deliverables: "Geo-tagged NCR Instagram Reel + Customer delivery highlights + Showroom CTA & Phone",
    idealFor: "Delhi-NCR dealerships, seasonal cashback campaigns, and showroom openings",
  },
  {
    id: "mod-integration",
    title: "Custom Build & Aftermarket Integration",
    deliverables: "Installation vlog on Black Panther / Rhino / Splendor + long-term road test + `/go` links",
    idealFor: "Fog lamps, exhausts, PPF/wraps, tyres, lubricants, and maintenance brands",
  },
  {
    id: "event-coverage",
    title: "National Launch Event & Ride Coverage",
    deliverables: "On-ground Mumbai/Pune/Bangalore launch reels + Story Highlights + Shorts coverage",
    idealFor: "Auto expos, OEM press rides, and national product unveilings",
  },
  {
    id: "gear-tech",
    title: "Riding Gear & Action Tech Spotlight",
    deliverables: "Dedicated gear breakdown + YouTube Shopping & affiliate storefront placement",
    idealFor: "Helmets, riding boots, armored jackets, gloves, cameras, and intercoms",
  },
];
