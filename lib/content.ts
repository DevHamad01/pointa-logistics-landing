import { assets } from "./assets";

export const nav = {
  announcement: { badge: "New", text: "Vehicle Load planning is live!", cta: "Explore now", href: "#load-planning" },
  links: [
    { label: "Platform", href: "#platform" },
    { label: "Features", href: "#features" },
    { label: "Solutions", href: "#solutions" },
    { label: "Resources", href: "#faq" },
    { label: "Contact Us", href: "#contact" },
  ],
};

export const hero = {
  eyebrow: "Fleet and Load Management",
  copy: "Loading is messy. Manual tracking slows you down. Pointa brings cargo into one view.",
  section: { label: "Section 2", percent: 94, weight: "5700", pressure: "3.91", height: "24" },
};

/** Fictional brand names for the trust strip. */
export const logos = ["Northline", "Haulix", "MERIDIAN", "corvex", "Stratus&Co", "FERRO", "Atlaswave", "Quayside"];

export const about = {
  lead: "Years of logistics experience,",
  rest: " built around one goal: giving you full visibility over every shipment.",
  stats: [
    { value: 68, suffix: "K+", label: "Shipments Delivered" },
    { value: 12, suffix: "+", label: "Country Covered" },
    { value: 98, suffix: "%", label: "Satisfaction Rate" },
    { value: 450, suffix: "+", label: "Branch Office" },
  ],
};

export const coreFeatures = {
  eyebrow: "Core Features",
  title: "Plan, load, and track in one flow.",
  sub: "Smarter tools for modern logistics teams with vehicle specifications, intelligent load planning, and connected fleet tracking.",
  items: [
    { title: "Choose the right vehicle.", body: "Compare vehicle sizes, capacity, and specs before assigning any shipment." },
    { title: "See every cargo section.", body: "Check how each section is loaded, from used space to weight per section." },
    { title: "Balance every axle load.", body: "Monitor axle and wheel load so every vehicle leaves properly balanced." },
  ],
};

export const loadPlanning = {
  eyebrow: "Load Planning",
  title: "Intelligent Load Planning for Every Container",
  body: "Pointa combines vehicle data, cargo sections, and axle load insights so every load is planned with confidence.",
  bullets: [
    "Section-by-section load view",
    "Axle and wheel load balance",
    "Cargo dimensions and pallet list",
    "One-prompt optimal load planning",
  ],
  cards: [
    { label: "Section 1", percent: 72, weight: "4200", pressure: "3.91", height: "12" },
    { label: "Section 2", percent: 94, weight: "5700", pressure: "3.91", height: "24" },
  ],
};

export const platform = {
  eyebrow: "The Platform",
  title: "One dashboard for every vehicle and load.",
  sub: "From fleet details to live GPS status, see every vehicle, cargo section, and shipment update in a single connected workspace.",
  features: [
    { n: "01", title: "Manage your whole fleet.", body: "Keep vehicle details, dimensions, and specs organized in one list." },
    { n: "02", title: "Plan smarter cargo loads.", body: "Visualize cargo distribution, load capacity, and weight at a glance." },
    { n: "03", title: "Track shipment progress.", body: "Stay informed on shipment status and updates as they happen." },
    { n: "04", title: "Monitor vehicle location.", body: "Check GPS and LTE status, vehicle location, and online activity anytime." },
  ],
};

export const vehicles = [
  { name: "Zephyr X1", dims: "1250 × 235 × 270 cm", weight: "1200 kg" },
  { name: "Aero S2", dims: "1280 × 240 × 275 cm", weight: "1300 kg" },
  { name: "Nova C3", dims: "1300 × 240 × 280 cm", weight: "1350 kg" },
  { name: "Orion Z5", dims: "1340 × 240 × 285 cm", weight: "1400 kg" },
  { name: "Echo V4", dims: "1360 × 245 × 285 cm", weight: "1450 kg" },
  { name: "Pinnacle P6", dims: "1400 × 250 × 290 cm", weight: "1500 kg" },
  { name: "Vector V7", dims: "1420 × 250 × 295 cm", weight: "1550 kg" },
];

export const useCases = {
  title: "Made for Logistics",
  items: [
    {
      label: "Container Shipping",
      body: "Plan container loads with a clear view of every section. See capacity, weight, and axle balance before the truck leaves the yard.",
      image: assets.usecaseContainers,
    },
    {
      label: "Warehouse Loading",
      body: "Organize dock loading with vehicle specs and section data, so every bay moves in order.",
      image: assets.usecaseDock,
    },
    {
      label: "Pallet Handling",
      body: "Add pallets by size and quantity, then let Pointa suggest the best way to load them.",
      image: assets.usecasePallets,
    },
  ],
};

export const faq = {
  items: [
    {
      q: "What Can I Manage Inside the Dashboard?",
      a: "Pointa brings vehicle lists, cargo sections, axle load, GPS status, and added loads into one dashboard, so nothing gets lost between tools.",
    },
    {
      q: "Can I Add My Own Vehicles to the List?",
      a: "Yes. Add any truck, trailer, or container with its dimensions, axle setup, and capacity, and it is ready for planning right away.",
    },
    {
      q: "How Does Pointa Help Me Balance Loads?",
      a: "Pointa calculates weight per section and per axle as you add cargo, and flags any axle or wheel that goes over its safe limit.",
    },
    {
      q: "Can I Track My Fleet?",
      a: "Every vehicle shows live GPS and LTE status, its current location, and whether it is online, all from the same dashboard.",
    },
    {
      q: "What Loads Can I Plan For?",
      a: "Pallets, boxes, ISO containers, and custom cargo. Set the size, weight, and quantity, and Pointa fits them into the right sections.",
    },
    {
      q: "How Do I Get Started With Pointa?",
      a: "Create an account, add your first vehicle, and plan a load in minutes. Our team can also help you import your existing fleet.",
    },
  ],
};

export const testimonials = {
  eyebrow: "Testimonial",
  title: "Logistics teams, in their words.",
  sub: "Hear how operations, fleet, and planning teams use Pointa to bring more clarity to loading, tracking, and daily shipment work.",
  items: [
    {
      quote: "Pointa changed how we plan every load. Seeing sections, axle weight, and vehicle status in one place makes our daily work clearer.",
      name: "Kashmir Khan",
      role: "Chief Logistic Officer",
      company: "Northline",
      image: assets.testimonial1,
    },
    {
      quote: "Our dock teams stopped guessing. Every bay knows what goes where, and trucks leave balanced the first time.",
      name: "Ayesha Rahman",
      role: "Warehouse Operations Lead",
      company: "Haulix",
      image: assets.testimonial2,
    },
    {
      quote: "Live GPS next to the load plan means fewer calls and faster answers for our customers. It just fits how we work.",
      name: "Imran Siddiqui",
      role: "Fleet Manager",
      company: "Meridian",
      image: assets.testimonial3,
    },
  ],
};

export const cta = {
  title: ["Move Your Logistics", "Operations Forward Today"],
  sub: "Bring greater visibility, smarter load planning, and connected fleet tracking into your logistics workflow.",
};

export const footer = {
  blurb: "A logistics platform for fleet management, intelligent load planning, and shipment visibility, all in one connected place.",
  columns: [
    {
      title: "Solutions",
      links: [
        "Fleet and Vehicle Management",
        "Load Planning",
        "Axle and Wheel Load Analysis",
        "Cargo Section Overview",
        "GPS and Vehicle Tracking",
        "Shipment Visibility",
        "Pallet and Cargo Management",
        "Orders, Documents, and Schedule",
      ],
    },
    { title: "Resources", links: ["Blog", "Help Center", "Documentation", "Privacy Policy", "Terms of Service"] },
    { title: "Company", links: ["About Us", "Careers", "Contact"] },
  ],
};
