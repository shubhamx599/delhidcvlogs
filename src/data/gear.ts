export type GearCategory = "Riding Gear" | "Vlogging & Camera" | "Bike Care & Mods";

export interface GearItem {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: GearCategory;
  featuredOn: string;
  badge: string;
  description: string;
  affiliateStatus: "active-campaign" | "catalog-search";
}

export const GEAR_ITEMS: GearItem[] = [
  {
    id: "wd40-mps",
    slug: "wd40",
    name: "WD-40 Multi-Use Maintenance Spray",
    brand: "WD-40",
    category: "Bike Care & Mods",
    featuredOn: "Active @dc_vlogss Instagram Bio Campaign",
    badge: "Active Campaign",
    description:
      "Essential rust-protection, chain-prep, and electrical moisture-displacement spray featured directly in Danish's Instagram bio link.",
    affiliateStatus: "active-campaign",
  },
  {
    id: "dsg-gpx9",
    slug: "dsg-gpx9",
    name: "DSG GPX-9 Motorcycle Riding Boots",
    brand: "DSG India",
    category: "Riding Gear",
    featuredOn: "Nov 27, 2026 @dc_vlogss Gear Review Reel",
    badge: "Reviewed on IG",
    description:
      "Track-inspired armored riding boots offering ankle protection, toe sliders, and highway touring stiffness.",
    affiliateStatus: "catalog-search",
  },
  {
    id: "dsg-alpha-air",
    slug: "dsg-alpha-air",
    name: "DSG Alpha Air Racing Gloves",
    brand: "DSG India",
    category: "Riding Gear",
    featuredOn: "Mission Rhino Dec 2026 YouTube Shopping",
    badge: "Tour Tested",
    description:
      "Breathable knuckle-armored summer & highway gloves worn during the Delhi-to-West Bengal Mission Rhino ride.",
    affiliateStatus: "catalog-search",
  },
  {
    id: "dsg-race-pro-v2",
    slug: "dsg-race-pro",
    name: "DSG Race Pro V2 Riding Pants",
    brand: "DSG India",
    category: "Riding Gear",
    featuredOn: "DELHI DC VLOGS YouTube Shopping",
    badge: "CE Armor",
    description:
      "Abrasion-resistant riding trousers engineered for long-distance highway runs and high-altitude mountain passes.",
    affiliateStatus: "catalog-search",
  },
  {
    id: "steelbird-sbh25",
    slug: "steelbird-helmet",
    name: "Steelbird SBH-25 Rudra / SBA-1 Full-Face Helmet",
    brand: "Steelbird",
    category: "Riding Gear",
    featuredOn: "DELHI DC VLOGS Kit & YouTube Shopping",
    badge: "Safety Pick",
    description:
      "Daily commuter and highway full-face helmet line regularly recommended across Danish's helmet-safety sign-offs.",
    affiliateStatus: "catalog-search",
  },
  {
    id: "solace-jacket",
    slug: "solace-jacket",
    name: "Solace All-Season Touring Jacket",
    brand: "Solace",
    category: "Riding Gear",
    featuredOn: "Flagship Splendor & Ladakh Ride Setup",
    badge: "All-Weather",
    description:
      "Multi-layer touring jacket built to handle winter Spiti windchill, monsoon rain, and summer Delhi traffic.",
    affiliateStatus: "catalog-search",
  },
  {
    id: "dji-osmo-action",
    slug: "dji-action",
    name: "DJI Osmo Action 5 Pro / Action 6",
    brand: "DJI",
    category: "Vlogging & Camera",
    featuredOn: "Dec 2026 DELHI DC VLOGS Tagged Kit",
    badge: "Primary Cam",
    description:
      "Low-light stabilized helmet-cam setup delivering crisp 4K moto-vlog footage even during night fog-lamp tests.",
    affiliateStatus: "catalog-search",
  },
  {
    id: "insta360-x3",
    slug: "insta360-x3",
    name: "Insta360 X3 360° Action Camera",
    brand: "Insta360",
    category: "Vlogging & Camera",
    featuredOn: "DELHI DC VLOGS & Harsil Ride Kit",
    badge: "360° Rig",
    description:
      "Invisible-selfie-stick 360 camera capturing sweeping mountain pass angles and third-person chase shots.",
    affiliateStatus: "catalog-search",
  },
  {
    id: "gopro-hero9",
    slug: "gopro-hero9",
    name: "GoPro Hero 9 Black + Mic Adaptor",
    brand: "GoPro",
    category: "Vlogging & Camera",
    featuredOn: "2.3M-View Splendor Build & Harsil Kit",
    badge: "Classic Rig",
    description:
      "Trusted chin-mount moto-vlogging action cam paired with external mic adaptor and Maono lavalier audio.",
    affiliateStatus: "catalog-search",
  },
  {
    id: "hjg-fog-lamps",
    slug: "hjg-fog-lamps",
    name: "HJG Universal LED Auxiliary Fog Lamps",
    brand: "HJG",
    category: "Bike Care & Mods",
    featuredOn: "Dec 8, 2026 Installation Vlog",
    badge: "Mod Favorite",
    description:
      "High-output dual-beam universal LED fog lights tested on Royal Enfield, Xtreme 125R, and scooters for highway night visibility.",
    affiliateStatus: "catalog-search",
  },
  {
    id: "acube-exhaust",
    slug: "acube-exhaust",
    name: "Acube Mart Universal Full Exhaust System",
    brand: "Acube Mart",
    category: "Bike Care & Mods",
    featuredOn: "Mission Rhino Dec 2026 Tagged Kit",
    badge: "Sound Mod",
    description:
      "Aftermarket exhaust hardware featured on Black Panther Xtreme 125R performance and sound build videos.",
    affiliateStatus: "catalog-search",
  },
  {
    id: "viewcage-screen-guard",
    slug: "xtreme-screen-guard",
    name: "Viewcage Digital Cluster Guard (Hero Xtreme 125R)",
    brand: "Viewcage",
    category: "Bike Care & Mods",
    featuredOn: "Mission Rhino Dec 2026 Tagged Kit",
    badge: "Xtreme 125R",
    description:
      "Scratch-resistant tempered cluster protector for the Hero Xtreme 125R digital instrument console.",
    affiliateStatus: "catalog-search",
  },
];
