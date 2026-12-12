export interface PartnerLocation {
  id: string;
  name: string;
  type: "Modification Workshop" | "Authorized Dealership";
  area: string;
  address: string;
  phone?: string;
  mapsUrl?: string;
  specialty: string;
  featuredContent: string;
  featuredUrl: string;
}

export const PARTNER_LOCATIONS: PartnerLocation[] = [
  {
    id: "gaurav-sticker-point",
    name: "Gaurav Sticker Point",
    type: "Modification Workshop",
    area: "Kalkaji, New Delhi",
    address: "306/10 DDA Flats, Kalkaji, New Delhi 110019",
    phone: "8178683185",
    mapsUrl: "https://maps.app.goo.gl/Ymc3pqrSLJo2m7ur9",
    specialty: "PPF wrapping, custom decals, Black Panther graphics, and HJG universal fog lamp installations",
    featuredContent: "Best HJG Fog Lamp Installed Finally (Dec 8, 2026)",
    featuredUrl: "https://www.youtube.com/watch?v=nHu3YLDdHQ4",
  },
  {
    id: "kamal-ustad-ji",
    name: "Kamal Ustad Ji Workshop",
    type: "Modification Workshop",
    area: "Okhla Phase 2, New Delhi",
    address: "Okhla Phase 2, Near Bajaj Showroom, New Delhi",
    phone: "98914 34348",
    specialty: "Mechanical builds, engine tuning, Splendor custom restorations, and tour prep",
    featuredContent: "Featured across DELHI DC VLOGS Ride & Build Descriptions",
    featuredUrl: "https://www.youtube.com/watch?v=tbdG1CC0FPs",
  },
  {
    id: "rohan-suzuki",
    name: "Rohan Suzuki",
    type: "Authorized Dealership",
    area: "Lajpat Nagar / Jamia, New Delhi",
    address: "Lajpat Nagar / Jamia Nagar Corridor, New Delhi",
    specialty: "Suzuki scooters, motorcycles, and Suzuki e-ACCESS electric scooter festive offers",
    featuredContent: "Suzuki e-ACCESS Festive Offer Reel (Nov 27, 2026)",
    featuredUrl: "https://www.instagram.com/dc_vlogss/reel/DgPPu02Bl5I/",
  },
  {
    id: "vaibhav-suzuki",
    name: "Vaibhav Suzuki",
    type: "Authorized Dealership",
    area: "Ghaziabad, Delhi NCR",
    address: "650/550, Rakesh Marg, Nehru Nagar, Ghaziabad, UP",
    phone: "9619168994",
    specialty: "New Suzuki deliveries, showroom walkarounds, and real ownership review shoots",
    featuredContent: "Real Ownership Review — Owner Speaks (Nov 20, 2026)",
    featuredUrl: "https://www.instagram.com/dc_vlogss/reel/Df_hw1CBwZ5/",
  },
  {
    id: "karol-bagh-seat-hub",
    name: "Karol Bagh Seat & Touring Specialists",
    type: "Modification Workshop",
    area: "Karol Bagh, Central Delhi",
    address: "Naiwala Auto Market, Karol Bagh, New Delhi",
    specialty: "Long-distance touring gel seats, scooter custom upholstery, and aftermarket handlebars",
    featuredContent: "Best Seat Modification in Karol Bagh — Aprilia SR 125 (268K+ views)",
    featuredUrl: "https://www.youtube.com/@Danishjourney05",
  },
];
