export interface GarageMod {
  part: string;
  brandOrShop: string;
  note: string;
  goSlug?: string;
}

export interface GarageBike {
  id: string;
  nickname: string;
  model: string;
  category: string;
  image: string;
  plateOrTag: string;
  status: string;
  testedHighlight: string;
  summary: string;
  specs: { label: string; value: string }[];
  mods: GarageMod[];
  featuredPlaylistUrl: string;
  featuredVideoId?: string;
}

export const GARAGE_BIKES: GarageBike[] = [
  {
    id: "black-panther",
    nickname: "Black Panther",
    model: "Hero Xtreme 125R",
    category: "Primary Endurance & Mod Build",
    image: "/images/hero-black-panther.jpg",
    plateOrTag: "DL 7S FR 6449",
    status: "Active Flagship Bike (130+ Videos)",
    testedHighlight: "62.7 kmpl City Mileage Test (1L) · 800KM+ Delhi–West Bengal",
    summary:
      "Danish's signature commuter-sport machine built to prove a 125cc bike can handle extreme touring — from Ladakh and Spiti winter passes to non-stop Delhi–Mumbai and Delhi–Kolkata endurance runs.",
    specs: [
      { label: "Playlist Archive", value: "130 Videos (@Danishjourney05)" },
      { label: "Tested Mileage", value: "62.7 kmpl (1L City Test)" },
      { label: "Endurance Runs", value: "Ladakh · Spiti · Mumbai · Kolkata" },
      { label: "Visual Signature", value: "Custom ADV & DC_VLOGSS Decals" },
    ],
    mods: [
      {
        part: "RX100 / Full System Exhaust Experiment",
        brandOrShop: "Acube Mart / Custom Setup",
        note: "216K+ views custom exhaust sound & performance build",
        goSlug: "acube-exhaust",
      },
      {
        part: "Phantom Automotive Dedicated Accessories & ADV Setup",
        brandOrShop: "Phantom Automotive (285K+ views)",
        note: "Touring crash guards, visor & adventure build styling",
      },
      {
        part: "190 Fat Tyre Trial & Mileage Benchmark",
        brandOrShop: "Custom Wheel Experiment",
        note: "Viral 260K+ view wide-tyre stability & fuel-economy test",
      },
      {
        part: "Digital Console Tempered Guard",
        brandOrShop: "Viewcage",
        note: "Tagged in Dec 2026 Mission Rhino kit",
        goSlug: "xtreme-screen-guard",
      },
    ],
    featuredPlaylistUrl: "https://www.youtube.com/@Danishjourney05/playlists",
    featuredVideoId: "BvGREtgIcLE",
  },
  {
    id: "rhino",
    nickname: "Rhino",
    model: "Bajaj Dominar 400",
    category: "Highway & Mountain Tourer",
    image: "/images/garage-rhino-dominar.jpg",
    plateOrTag: "Mission Rhino 2026",
    status: "Retrieved Dec 2026 After 4 Years",
    testedHighlight: "18+ Dominar Archive Videos · Dec 2026 West Bengal Recovery",
    summary:
      "Danish's heavyweight touring machine brought back into active service during the viral December 2026 'Mission Rhino' series — riding 800KM+ from Delhi to Kolkata to rescue, re-tyre, and rebuild it.",
    specs: [
      { label: "Touring Legacy", value: "Winter Rides & Highway Series" },
      { label: "Current Series", value: "Mission Rhino (5-Ep Kolkata Arc)" },
      { label: "Recovery Trip", value: "800KM+ Day-1 Highway Run" },
      { label: "Role in Garage", value: "Long-Haul Flagship Tourer" },
    ],
    mods: [
      {
        part: "Kolkata Used Performance Tyre Replacement",
        brandOrShop: "Mission Rhino Ep. 5 Build",
        note: "Fresh rubber hunt documented across Kolkata tyre markets",
      },
      {
        part: "Universal Auxiliary Fog Lamps",
        brandOrShop: "HJG / Gaurav Sticker Point",
        note: "Highway night visibility setup for mountain & expressway runs",
        goSlug: "hjg-fog-lamps",
      },
      {
        part: "Touring Riding Gear Kit",
        brandOrShop: "DSG Alpha Air & Race Pro V2",
        note: "Tested across winter and high-speed highway stretches",
        goSlug: "dsg-alpha-air",
      },
    ],
    featuredPlaylistUrl: "https://www.youtube.com/watch?v=BvGREtgIcLE",
    featuredVideoId: "BvGREtgIcLE",
  },
  {
    id: "splendor-builds",
    nickname: "#Khushi & Cafe Racer",
    model: "Hero Splendor+ / BS6",
    category: "Viral Modification Legends",
    image: "/images/garage-splendor-custom.jpg",
    plateOrTag: "2.3M+ View Legacy",
    status: "200+ Build & Ride Videos",
    testedHighlight: "2.3M Views Flagship Build · 100cc Leh Ladakh & Rajasthan Rides",
    summary:
      "The iconic Indian commuter that launched DELHI DC VLOGS to over 2.3 million single-video views — transformed into cafe racers, scrap-to-new restorations, full PPF showcases, and 100cc Himalayan conquerors.",
    specs: [
      { label: "Top Build Video", value: "2.3M Views (2021 BS6 Mod)" },
      { label: "Cafe Racer Series", value: "35 Dedicated Videos" },
      { label: "100cc Expeditions", value: "Ladakh (21 Ep) · Rajasthan (13 Ep)" },
      { label: "2020 BS6 #Khushi", value: "89 Videos + 24 Mileage Tests" },
    ],
    mods: [
      {
        part: "Transparent PPF & Black Accessory Pack",
        brandOrShop: "Gaurav Sticker Point (Kalkaji)",
        note: "Full body protective wrap & blacked-out hardware (1.2M+ views style)",
      },
      {
        part: "Custom Alloy Wheels & Cafe Racer Trim",
        brandOrShop: "Delhi Mod Workshops",
        note: "2000-to-2020 generation conversions & scrap restorations (1M+ views)",
      },
      {
        part: "HJG Universal LED Fog Lamp Setup",
        brandOrShop: "HJG / Kalkaji Install",
        note: "Budget commuter night-ride upgrade tested on camera",
        goSlug: "hjg-fog-lamps",
      },
    ],
    featuredPlaylistUrl: "https://www.youtube.com/watch?v=INhOih18u_Y",
    featuredVideoId: "INhOih18u_Y",
  },
  {
    id: "heritage-garage",
    nickname: "Heritage & 4W Projects",
    model: "Yamaha RXG 135 · Hero Impulse · Alto K10",
    category: "Restorations & Multi-Vehicle Builds",
    image: "/images/rider-highway-profile.jpg",
    plateOrTag: "Multi-Build Archive",
    status: "Full Playlist Series",
    testedHighlight: "19-Ep RXG 135 Restore · 34-Ep Hero Impulse · 35 Car Mod Videos",
    summary:
      "Beyond modern commuters and tourers, Danish has documented full ground-up restorations of classic two-strokes, off-roaders, Pulsars (220F/200NS), and Maruti Alto K10 hill-trip car builds.",
    specs: [
      { label: "Yamaha RXG 135", value: "19-Video Full Restoration" },
      { label: "Hero Impulse", value: "34-Video Dual-Sport Archive" },
      { label: "Pulsar 220 & 200NS", value: "65 Combined Mod/Ride Videos" },
      { label: "Car Projects (Alto K10)", value: "35 Car Mod Videos + Nainital" },
    ],
    mods: [
      {
        part: "Complete Classic Two-Stroke Rebuild",
        brandOrShop: "Delhi Mechanical Specialists",
        note: "Frame, engine, chrome, and classic stance restoration on RXG 135",
      },
      {
        part: "Karol Bagh Custom Touring Seats",
        brandOrShop: "Naiwala Auto Market, Karol Bagh",
        note: "Custom contoured cushions for scooters & tourers (268K+ views)",
      },
    ],
    featuredPlaylistUrl: "https://www.youtube.com/@DelhiDcVlogs/playlists",
    featuredVideoId: "tbdG1CC0FPs",
  },
];

export interface ComparisonBike {
  id: string;
  name: string;
  segment: string;
  highlightNumber: string;
  coveredFormat: string;
  bestFor: string;
  danishVerdict: string;
  sourceLabel: string;
  sourceUrl: string;
}

export const BIKE_COMPARATOR_LIST: ComparisonBike[] = [
  {
    id: "xtreme-125r",
    name: "Hero Xtreme 125R (Black Panther)",
    segment: "125cc Sporty Commuter",
    highlightNumber: "62.7 kmpl (1L City Mileage Test)",
    coveredFormat: "130+ Long-Term Build & Touring Videos",
    bestFor: "Young riders wanting sporty stance + proven 800KM+ highway endurance",
    danishVerdict:
      "Danish's go-to daily & endurance machine — proven across Ladakh, Spiti winter, Mumbai non-stop, and Kolkata rides while delivering strong 1L mileage.",
    sourceLabel: "Watch @Danishjourney05 Series",
    sourceUrl: "https://www.youtube.com/@Danishjourney05",
  },
  {
    id: "tvs-raider",
    name: "TVS Raider 125",
    segment: "125cc Tech Commuter",
    highlightNumber: "1M+ Views Honest Review Benchmark",
    coveredFormat: "Full BS6 Review & 2026 Event Reels",
    bestFor: "Feature-packed city riding & sporty digital cluster appeal",
    danishVerdict:
      "One of the earliest viral 125cc challenger reviews on DELHI DC VLOGS — praised for refined city pep and youth-oriented styling.",
    sourceLabel: "Explore @DelhiDcVlogs",
    sourceUrl: "https://www.youtube.com/@DelhiDcVlogs",
  },
  {
    id: "splendor-xtec",
    name: "Hero Splendor+ XTEC 2.0",
    segment: "100cc Everyday Icon & Mod Base",
    highlightNumber: "2.3M+ Views Mod Legacy · 24 Mileage Tests",
    coveredFormat: "Walkarounds, PPF Builds & Head-to-Head Tests",
    bestFor: "Maximum resale, unmatched mod ecosystem, and ultra-low running cost",
    danishVerdict:
      "Undisputed king of budget Indian modifications — from transparent PPF protection to full cafe-racer and 100cc Ladakh builds.",
    sourceLabel: "Watch Flagship Mod Video",
    sourceUrl: "https://www.youtube.com/watch?v=INhOih18u_Y",
  },
  {
    id: "tvs-radeon",
    name: "TVS Radeon 110 LED",
    segment: "110cc Rugged Commuter",
    highlightNumber: "13.3K+ IG Likes · Direct Splendor Rival",
    coveredFormat: "Quick Review Reel + Full Comparison Video",
    bestFor: "Sturdy daily utility, comfortable seat, and LED headlamp upgrade",
    danishVerdict:
      "Directly pitted against Hero Splendor Plus in Nov 2026 comparisons — standout value for riders seeking rugged commuter comfort.",
    sourceLabel: "Watch IG Collab Reel",
    sourceUrl: "https://www.instagram.com/danishjourney05/reel/DfyqtIFt1c4/",
  },
  {
    id: "oben-rorr-evo",
    name: "Oben Rorr EVO",
    segment: "Electric Motorcycle",
    highlightNumber: "Off-Road Torque Test Feature",
    coveredFormat: "11:24 Off-Road Ride Review + IG Reel",
    bestFor: "EV adopters wanting motorcycle ergonomics instead of a scooter",
    danishVerdict:
      "Put through real off-road performance testing in Nov 2026 to see how electric torque holds up outside smooth city tarmac.",
    sourceLabel: "Watch Off-Road IG Reel",
    sourceUrl: "https://www.instagram.com/dc_vlogss/reel/DgNKFAxh9uN/",
  },
  {
    id: "suzuki-e-access",
    name: "Suzuki e-ACCESS",
    segment: "Electric Family Scooter",
    highlightNumber: "₹1,40,200 Festive Promo Highlighted",
    coveredFormat: "Showroom Festive Walkaround & Owner Talks",
    bestFor: "Reliable urban electric commuting backed by authorized Suzuki dealers",
    danishVerdict:
      "Featured alongside real Delhi-NCR customer deliveries and showroom cashback promos for practical EV scooter buyers.",
    sourceLabel: "View Dealer Offer Reel",
    sourceUrl: "https://www.instagram.com/dc_vlogss/reel/DgPPu02Bl5I/",
  },
];
