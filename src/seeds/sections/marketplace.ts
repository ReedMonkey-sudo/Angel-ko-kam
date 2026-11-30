import db from "@/config/db/index";
import logger from "@/config/logger";
import marketplaceListing, { marketplaceListingImage } from "@/modules/marketplace/schema";
import businesses from "@/modules/businesses/schema";
import vendorCategory from "@/modules/businesses/vendorcategory/schema";
import currency from "@/modules/currency/schema";
import user from "@/modules/user/schema";
import type { SeedContext } from "./types";
import { asc } from "drizzle-orm";

interface ListingSeedItem {
  businessName: string;
  categoryName: string;
  title: string;
  description: string;
  pricingType: "fixed" | "range" | "starting_from" | "negotiable" | "contact_for_price";
  priceMin?: string | null;
  priceMax?: string | null;
  priceUnit?: string | null;
  minOrderQuantity?: number | null;
  specifications?: Record<string, string> | Array<{ key: string; value: string }>;
  images: Array<{
    url: string;
    publicId: string;
  }>;
}

const LISTING_ITEMS: ListingSeedItem[] = [
  // 1. Bridal Lehenga
  {
    businessName: "The Bridal Trousseau",
    categoryName: "Attire & Accessories",
    title: "Handcrafted Crimson Velvet Bridal Lehenga",
    description:
      "Exquisite zardozi and dabka embroidery on pure crimson velvet. Features double dupatta styling with silk organza veil, heavy kalis, and bespoke blouse tailoring.",
    pricingType: "starting_from",
    priceMin: "85000",
    priceUnit: "piece",
    minOrderQuantity: 1,
    specifications: [
      { key: "Fabric", value: "Pure Velvet & Raw Silk" },
      { key: "Embroidery", value: "Hand Zardozi, Dabka & Resham" },
      { key: "Occasion", value: "Bridal / Wedding Ceremony" },
      { key: "Customization", value: "Made to order (3-4 weeks lead time)" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_lehenga_1",
      },
      {
        url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_lehenga_2",
      },
      {
        url: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_lehenga_3",
      },
    ],
  },
  // 2. Groom Sherwani
  {
    businessName: "Sherwani House",
    categoryName: "Attire & Accessories",
    title: "Royal Ivory Benarasi Brocade Groom Sherwani Set",
    description:
      "Regal handwoven Benarasi brocade groom sherwani ensemble. Complete with pure silk churidar, hand-embroidered doshala stole, matching safa turban, and multi-strand pearl mala.",
    pricingType: "starting_from",
    priceMin: "65000",
    priceUnit: "complete set",
    minOrderQuantity: 1,
    specifications: [
      { key: "Fabric", value: "Pure Benarasi Silk Brocade" },
      { key: "Set Includes", value: "Sherwani, Kurta, Churidar, Stole, Safa, Pearl Mala" },
      { key: "Fit", value: "Custom Bespoke Tailored to Measurements" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_sherwani_1",
      },
      {
        url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_sherwani_2",
      },
    ],
  },
  // 3. Kundan Choker
  {
    businessName: "Sparkle Jewelry",
    categoryName: "Jewelry",
    title: "Royal 22K Gold Plated Kundan & Emerald Bridal Choker Set",
    description:
      "High-grade brass handcrafted kundan choker set finished with 22K micron gold polish. Includes heavy choker, jhumkas, maang tikka, and delicate nose ring (nath).",
    pricingType: "fixed",
    priceMin: "32000",
    priceUnit: "set",
    minOrderQuantity: 1,
    specifications: [
      { key: "Metal", value: "Brass with 22K Micron Gold Polish" },
      { key: "Stones", value: "Semi-precious Kundan, Emeralds, Cultured Pearls" },
      { key: "Includes", value: "Choker, Jhumkas, Maang Tikka, Nath" },
      { key: "Warranty", value: "1-Year Polish & Craftsmanship Warranty" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_jewelry_1",
      },
      {
        url: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_jewelry_2",
      },
    ],
  },
  // 4. Temple Bangles
  {
    businessName: "The Jewel Box",
    categoryName: "Jewelry",
    title: "Antique Temple Nakshi Work Gold Kada Bangles (Pair of 2)",
    description:
      "Intricately carved Goddess Lakshmi and floral motif antique kadas with screw lock mechanism. Weight balanced for comfortable all-day wedding wear.",
    pricingType: "range",
    priceMin: "18000",
    priceMax: "24000",
    priceUnit: "pair",
    minOrderQuantity: 1,
    specifications: [
      { key: "Style", value: "Temple Nakshi Antique Matte Gold" },
      { key: "Size", value: "Adjustable 2.4 / 2.6 / 2.8" },
      { key: "Closure", value: "Side Screw Lock Mechanism" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_bangle_1",
      },
    ],
  },
  // 5. Scroll Invitations
  {
    businessName: "Paper & Pixels Studio",
    categoryName: "Invitations & Stationery",
    title: "Velvet Royal Boxed Scroll Invitations with Wax Seal & Foil Stamping",
    description:
      "Handmade metallic cotton paper rolled scroll invitations housed in rich suede-lined rigid trunk boxes with personalized brass seal and gold foil hot-stamping.",
    pricingType: "fixed",
    priceMin: "450",
    priceUnit: "card box set",
    minOrderQuantity: 50,
    specifications: [
      { key: "Box Material", value: "Rigid Cardboard wrapped in Premium Suede" },
      { key: "Scroll Paper", value: "250 GSM Handmade Cotton Rag Paper" },
      { key: "Printing", value: "Metallic Gold Foil Stamping" },
      { key: "Min Order", value: "50 Boxes" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_invitation_1",
      },
      {
        url: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_invitation_2",
      },
    ],
  },
  // 6. Rose Mandap Setup
  {
    businessName: "Creative Blooms & Decor",
    categoryName: "Decor & Design",
    title: "Luxury Ecuadorian Fresh Rose & Jasmine Canopy Mandap Decor",
    description:
      "Four-pillar traditional wooden carved mandap wrapped in lush cascading jasmine ropes, 2,500 premium Ecuadorian red and blush roses, and ambient warm pillar lamps.",
    pricingType: "starting_from",
    priceMin: "120000",
    priceUnit: "event setup",
    minOrderQuantity: 1,
    specifications: [
      { key: "Flowers", value: "100% Fresh Roses, Mogra & Baby's Breath" },
      { key: "Mandap Structure", value: "Carved Teakwood Finish 12ft x 12ft" },
      { key: "Includes", value: "Mandap, 2 Groom/Bride Chairs, 4 Low Seating Chowkis, Havan Kund Base" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_decor_1",
      },
      {
        url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_decor_2",
      },
    ],
  },
  // 7. Chafing Dishes
  {
    businessName: "Gourmet Catering & Menus",
    categoryName: "Food & Catering",
    title: "Antique Hammered Brass Buffet Chafing Dishes (Set of 6)",
    description:
      "Commercial-grade hammered brass food warmers with food-safe stainless steel inserts, dual fuel burners, and roll-top viewing glass lids for luxury banquets.",
    pricingType: "fixed",
    priceMin: "28000",
    priceUnit: "set of 6",
    minOrderQuantity: 1,
    specifications: [
      { key: "Capacity", value: "9 Liters per Chafing Dish" },
      { key: "Material", value: "Pure Brass Outer, Food-Grade SS 304 Inner" },
      { key: "Heating", value: "Chafing Fuel or Electric Plate Compatible" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_catering_1",
      },
    ],
  },
  // 8. Heirloom Album
  {
    businessName: "Snapshot Wedding Photography",
    categoryName: "Photography & Videography",
    title: "Crystal Glass Lay-Flat Wedding Heirloom Album & Trunk Box",
    description:
      "40-spread seamless panoramic lay-flat wedding album. Printed on 350 GSM HD lustre photo paper with beveled acrylic glass cover and Italian velvet binding.",
    pricingType: "fixed",
    priceMin: "18500",
    priceUnit: "album",
    minOrderQuantity: 1,
    specifications: [
      { key: "Dimensions", value: "12 x 18 inches" },
      { key: "Pages", value: "40 Spreads (80 Pages)" },
      { key: "Paper", value: "Fuji Crystal HD Archival Lustre" },
      { key: "Box", value: "Personalized Engraved Wooden Trunk" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_album_1",
      },
      {
        url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_album_2",
      },
    ],
  },
  // 9. Gift Hamper
  {
    businessName: "The Gift Hamper Co.",
    categoryName: "Gifts & Favors",
    title: "Artisan Dry Fruit & Organic Honey Wedding Return Gift Hampers",
    description:
      "Handcrafted pine wood hampers containing premium Afghan almonds, jumbo cashews, organic wild forest honey jar, and customized wedding thank-you cards.",
    pricingType: "negotiable",
    priceMin: "1200",
    priceUnit: "hamper",
    minOrderQuantity: 25,
    specifications: [
      { key: "Contents", value: "Almonds 200g, Cashews 200g, Honey 150g" },
      { key: "Box Type", value: "Pine Wood with Laser Engraved Custom Lid" },
      { key: "Min Order", value: "25 Hampers" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_hamper_1",
      },
      {
        url: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_hamper_2",
      },
    ],
  },
  // 10. Cold Fireworks & Fog
  {
    businessName: "Lumina AV Solutions",
    categoryName: "Lighting & AV",
    title: "Sparkular Cold Firework Guns & Low-Fog Cloud Effect Package",
    description:
      "Indoor-safe odorless cold spark pyrotechnic fountains with dry-ice dancing on clouds low-fog machine. Includes certified technician and DMX controller.",
    pricingType: "range",
    priceMin: "35000",
    priceMax: "65000",
    priceUnit: "event session",
    minOrderQuantity: 1,
    specifications: [
      { key: "Spark Height", value: "2m to 5m Adjustable" },
      { key: "Safety", value: "Indoor Safe, No Smoke, Non-Hazardous" },
      { key: "Duration", value: "Grand Entry, Varmala & Cake Cutting" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_pyro_1",
      },
      {
        url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_pyro_2",
      },
    ],
  },
  // 11. Bridal Henna Cones
  {
    businessName: "Henna Haven",
    categoryName: "Beauty & Grooming",
    title: "Organic Sojat Triple-Sifted Bridal Henna Cones (Box of 20)",
    description:
      "100% natural chemical-free fresh henna cones made from organic Sojat mehndi leaves, pure eucalyptus oil, and cajeput oil. Guarantees deep dark maroon stain.",
    pricingType: "fixed",
    priceMin: "2400",
    priceUnit: "box of 20",
    minOrderQuantity: 1,
    specifications: [
      { key: "Weight", value: "30g per cone" },
      { key: "Ingredients", value: "Organic Mehendi Powder, Tea Brew, Essential Oils" },
      { key: "Storage", value: "Store frozen up to 6 months" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1590144662036-33bf0ebd2c7f?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_henna_1",
      },
      {
        url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_henna_2",
      },
    ],
  },
  // 12. Chandelier Canopy (Alice Elite Events)
  {
    businessName: "Alice Elite Events & Management",
    categoryName: "Planning & Coordination",
    title: "Grand Crystal Chandelier & Cascading Wisteria Ceiling Canopy Setup",
    description:
      "Spectacular suspended ceiling transformation with 8 multi-tiered imperial crystal chandeliers and cascading artificial ivory & blush wisteria blooms.",
    pricingType: "contact_for_price",
    specifications: [
      { key: "Grid Size", value: "30ft x 40ft Truss Suspension" },
      { key: "Lighting", value: "Dimmable Warm Golden LED Glow" },
      { key: "Setup Time", value: "8 Hours Full Production" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_chandelier_1",
      },
      {
        url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_chandelier_2",
      },
    ],
  },
  // 13. Vintage Car
  {
    businessName: "Luxury Wheels Transport",
    categoryName: "Transportation",
    title: "Vintage 1965 Classic Open-Top Convertible with Chauffeur",
    description:
      "Show-stopping vintage pearl white convertible with burgundy leather upholstery. Includes liveried chauffeur, fresh floral garland decoration, and fuel.",
    pricingType: "starting_from",
    priceMin: "30000",
    priceUnit: "day (8 hours)",
    minOrderQuantity: 1,
    specifications: [
      { key: "Make & Model", value: "1965 Classic Roadster Convertible" },
      { key: "Chauffeur", value: "Uniformed Chauffeur Included" },
      { key: "Service Area", value: "Kathmandu Valley" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_car_1",
      },
      {
        url: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_car_2",
      },
    ],
  },
  // 14. Floral Organza Saree Set
  {
    businessName: "The Bridal Trousseau",
    categoryName: "Attire & Accessories",
    title: "Hand-Painted Pastel Floral Pure Organza Silk Saree Set",
    description:
      "Breathtaking lavender organza silk saree hand-painted with English roses and finished with delicate scalloped gota patti embroidery. Includes raw silk designer blouse.",
    pricingType: "fixed",
    priceMin: "28500",
    priceUnit: "saree ensemble",
    minOrderQuantity: 1,
    specifications: [
      { key: "Fabric", value: "100% Pure Organza Silk" },
      { key: "Technique", value: "Hand Painting & Gota Scallop Border" },
      { key: "Blouse", value: "Unstitched Heavy Raw Silk Included" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_saree_1",
      },
    ],
  },
  // 15. Bandhgala Suit
  {
    businessName: "Sherwani House",
    categoryName: "Attire & Accessories",
    title: "Midnight Blue Italian Velvet Bandhgala Jodhpuri Suit",
    description:
      "Structured royal bandhgala suit tailored from premium Italian micro-velvet. Embellished with antique lion crest metal buttons and coordinated bespoke trousers.",
    pricingType: "fixed",
    priceMin: "38000",
    priceUnit: "2-piece suit",
    minOrderQuantity: 1,
    specifications: [
      { key: "Fabric", value: "Italian Micro-Velvet" },
      { key: "Buttons", value: "Handcrafted Antique Brass Crest" },
      { key: "Style", value: "Modern Slim-Fit Prince Suit" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_bandhgala_1",
      },
    ],
  },
  // 16. Diamond Solitaire Engagement Ring
  {
    businessName: "The Jewel Box",
    categoryName: "Jewelry",
    title: "Certified 1.5 Carat VVS1 Round Brilliant Solitaire Ring in Platinum",
    description:
      "IGI certified ideal-cut solitaire diamond set in 950 pure platinum with pavé diamond halo band. Accompanied by lifetime cleaning and certificate of authenticity.",
    pricingType: "contact_for_price",
    specifications: [
      { key: "Carat Weight", value: "1.50 ct Center + 0.35 ct Pavé" },
      { key: "Clarity & Color", value: "VVS1 / E-Color" },
      { key: "Certification", value: "IGI Internationally Certified" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_diamond_1",
      },
      {
        url: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_diamond_2",
      },
    ],
  },
  // 17. Matha Patti & Tikka
  {
    businessName: "Sparkle Jewelry",
    categoryName: "Jewelry",
    title: "Traditional Kashmiri Jadau Pearl Matha Patti & Sheeshpatti Headpiece",
    description:
      "Two-tier crescent jadau sheeshpatti studded with natural seed pearls and green meenakari detailing. Sits comfortably with secure hair comb attachments.",
    pricingType: "fixed",
    priceMin: "14500",
    priceUnit: "headpiece",
    minOrderQuantity: 1,
    specifications: [
      { key: "Setting", value: "Jadau Meenakari with Real Pearls" },
      { key: "Finish", value: "24K Micron Antique Matte Gold" },
      { key: "Fastening", value: "Hair Combs & Adjustable Loops" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_headpiece_1",
      },
    ],
  },
  // 18. Animated Video Invitations
  {
    businessName: "The Invitation Co.",
    categoryName: "Invitations & Stationery",
    title: "Cinematic 3D Animated WhatsApp Wedding Invitation Video Suite",
    description:
      "Fully customized 60-second 4K vertical animated story with custom caricature avatars, couple love story timeline, ceremony calendar, and musical score.",
    pricingType: "fixed",
    priceMin: "9500",
    priceUnit: "video suite",
    minOrderQuantity: 1,
    specifications: [
      { key: "Resolution", value: "4K UHD 60fps (9:16 Mobile Optimized)" },
      { key: "Turnaround", value: "5 Business Days with 3 Revision Rounds" },
      { key: "Format", value: "MP4 Video + Digital PDF Save-The-Date Card" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_video_invitation_1",
      },
    ],
  },
  // 19. Boho Pampas Pathway
  {
    businessName: "Aesthetic Decor & Florists",
    categoryName: "Decor & Design",
    title: "Boho Chic Fluffy Pampas Grass & Preserved Eucalyptus Aisle Decor",
    description:
      "Modern bohemian ceremony aisle styling featuring 16 oversized wicker urns filled with bleached pampas grass, dried palms, terracotta pots, and geometric lanterns.",
    pricingType: "starting_from",
    priceMin: "45000",
    priceUnit: "aisle package",
    minOrderQuantity: 1,
    specifications: [
      { key: "Length", value: "Covers up to 50ft Wedding Aisle" },
      { key: "Elements", value: "16 Pampas Urns, 20 Brass Lanterns, Woven Rug Runner" },
      { key: "Eco-Friendly", value: "100% Sustainable Preserved Botanicals" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_boho_1",
      },
    ],
  },
  // 20. Neon Signage & Mirror Floor
  {
    businessName: "Event Aura",
    categoryName: "Decor & Design",
    title: "Custom Acrylic Neon Monogram & Glossy Mirror Dance Floor",
    description:
      "Seamless high-gloss white mirror dance floor with waterproof protective film and custom 4ft double-ring neon monogram of couple names with remote color dimmer.",
    pricingType: "fixed",
    priceMin: "55000",
    priceUnit: "installation",
    minOrderQuantity: 1,
    specifications: [
      { key: "Floor Size", value: "24ft x 24ft High Gloss Mirror Polycarbonate" },
      { key: "Neon Sign", value: "Custom Names Neon Flex (Kept by couple as souvenir)" },
      { key: "Safety", value: "Slip-resistant beveled edging" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_neon_1",
      },
    ],
  },
  // 21. Live Newari Food Station
  {
    businessName: "Kathmandu Spices & Buffet",
    categoryName: "Food & Catering",
    title: "Traditional Newari Live Baji, Choila & Chatamari Feast Station",
    description:
      "Interactive live culinary counter preparing fresh stone-roasted spiced duck choila, crispy rice crepes (chatamari), samay baji sets, and clay cup aila pouring ceremony.",
    pricingType: "range",
    priceMin: "1200",
    priceMax: "1800",
    priceUnit: "guest",
    minOrderQuantity: 100,
    specifications: [
      { key: "Cuisine", value: "Authentic Newari Heritage Delicacies" },
      { key: "Chefs", value: "4 Traditional Master Chefs on Live Counters" },
      { key: "Presentation", value: "Brass Platters, Clay Bowls & Banana Leaves" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_newari_1",
      },
    ],
  },
  // 22. 5-Tier Chocolate Wedding Cake
  {
    businessName: "The Royal Feast Caterers",
    categoryName: "Food & Catering",
    title: "5-Tier Grand Belgian Truffle & Champagne Wedding Cake",
    description:
      "Showpiece wedding cake crafted with 70% dark Belgian Callebaut chocolate ganache, champagne-infused vanilla sponge, wafer paper sugar flowers, and 24K edible gold leaf.",
    pricingType: "fixed",
    priceMin: "32000",
    priceUnit: "cake (serves 150)",
    minOrderQuantity: 1,
    specifications: [
      { key: "Height", value: "3.5 Feet 5-Tier Architecture" },
      { key: "Flavors", value: "Belgian Truffle, Salted Caramel & Champagne Berry" },
      { key: "Delivery", value: "Climate-Controlled Venue Delivery & Cake Table Setup" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_cake_1",
      },
      {
        url: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_cake_2",
      },
    ],
  },
  // 23. Cinematic Teaser
  {
    businessName: "Lens & Light Photography",
    categoryName: "Photography & Videography",
    title: "4K Cinema Wedding Teaser & Color-Graded Highlight Reel",
    description:
      "Award-winning cinematic video package shot with Sony FX3 cine cameras. Includes next-day 60-sec Instagram reel teaser and 5-min emotive story highlight film.",
    pricingType: "fixed",
    priceMin: "75000",
    priceUnit: "film package",
    minOrderQuantity: 1,
    specifications: [
      { key: "Camera Rig", value: "Dual Sony FX3 with Prime Cinema Lenses" },
      { key: "Audio", value: "Multi-track lavalier ceremony speech capture" },
      { key: "Deliverables", value: "1-min Reel (24h) + 5-7 min Cinema Film (2 weeks)" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_film_1",
      },
    ],
  },
  // 24. 360 Spin Booth
  {
    businessName: "EverAfter Films",
    categoryName: "Photography & Videography",
    title: "360-Degree Slow-Motion Spin Video Booth with RGB Lighting Ring",
    description:
      "Unlimited slow-motion spin videos with custom event branding overlays, instant AirDrop / QR code sharing, fun wedding props, and professional attendant.",
    pricingType: "range",
    priceMin: "25000",
    priceMax: "40000",
    priceUnit: "event rental (4 hours)",
    minOrderQuantity: 1,
    specifications: [
      { key: "Platform Size", value: "Holds up to 4-5 adults safely" },
      { key: "Sharing", value: "Instant iPhone AirDrop, SMS & QR Code Station" },
      { key: "Included", value: "Operator, Crowd Stanchions, Party Props" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_booth_1",
      },
    ],
  },
  // 25. Polaroid Guestbook
  {
    businessName: "Pixel Stories",
    categoryName: "Photography & Videography",
    title: "Instant Fujifilm Instax Guestbook & Keepsake Station",
    description:
      "Self-service photo station equipped with 2 Fujifilm Instax Wide cameras, 100 photo films, gold/silver metallic markers, adhesive tape, and personalized leather memory album.",
    pricingType: "fixed",
    priceMin: "16500",
    priceUnit: "station kit",
    minOrderQuantity: 1,
    specifications: [
      { key: "Film Included", value: "100 Wide Instax Film Prints" },
      { key: "Album", value: "Engraved Leather Guestbook with 50 Black Pages" },
      { key: "Accessories", value: "12 Metallic Gel Pens, Photo Corner Stickers" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_instax_1",
      },
    ],
  },
  // 26. Soy Candles
  {
    businessName: "Custom Keepsakes",
    categoryName: "Gifts & Favors",
    title: "Personalized Scented Soy Candles in Rose Gold Tins (Pack of 50)",
    description:
      "Hand-poured 100% natural organic soy wax candles scented with lavender, French vanilla, and rose petals. Features customized wedding monogram foil label on lid.",
    pricingType: "fixed",
    priceMin: "17500",
    priceUnit: "pack of 50",
    minOrderQuantity: 1,
    specifications: [
      { key: "Wax", value: "100% Organic Soy Wax with Cotton Wick" },
      { key: "Burn Time", value: "25+ Hours per Candle" },
      { key: "Packaging", value: "Rose Gold Metal Tin with Organza Pouches" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_candle_1",
      },
    ],
  },
  // 27. Concert Truss Lighting
  {
    businessName: "Lumina AV Solutions",
    categoryName: "Lighting & AV",
    title: "Concert-Grade Moving Head Stage Lighting & Wireless Pixel Tubes",
    description:
      "Full Sangeet & Reception lighting rig with 12 Beam moving heads, 16 Astera wireless RGB pixel tubes, hazers, and computerized light programming synchronized to music.",
    pricingType: "range",
    priceMin: "50000",
    priceMax: "95000",
    priceUnit: "production package",
    minOrderQuantity: 1,
    specifications: [
      { key: "Equipment", value: "12 Moving Heads, 16 Wireless Pixel Tubes, 2 Hazers" },
      { key: "Control", value: "GrandMA2 Console with Dedicated Lighting Engineer" },
      { key: "Setup", value: "All aluminum trusses and safety rigging included" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_truss_1",
      },
    ],
  },
  // 28. DJ Sound System
  {
    businessName: "DJ Sonic Entertainment",
    categoryName: "Music & Entertainment",
    title: "High-Output Line Array Club Sound System with Wireless Mics",
    description:
      "Premium JBL/RCF line array sound system supporting crowds up to 1,000 guests. Deep crystal bass, Shure wireless handheld and lapel mics, and live audio engineer.",
    pricingType: "fixed",
    priceMin: "45000",
    priceUnit: "event rental",
    minOrderQuantity: 1,
    specifications: [
      { key: "Sound Output", value: "10,000 Watts RMS Line Array with Dual 18\" Subs" },
      { key: "Microphones", value: "4 Shure Beta Wireless Mics with Antennas" },
      { key: "Engineer", value: "Professional Sound Technician on site throughout" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_sound_1",
      },
    ],
  },
  // 29. Live Saxophone & Band
  {
    businessName: "Live Wire Band",
    categoryName: "Music & Entertainment",
    title: "Acoustic Pop & Bollywood Live Trio with Saxophonist for Cocktails",
    description:
      "Sophisticated 3-piece acoustic ensemble (Acoustic Guitarist, Vocals, Saxophonist/Flutist) performing smooth jazz, unplugged romantic ballads, and cocktail lounge classics.",
    pricingType: "fixed",
    priceMin: "40000",
    priceUnit: "performance (3 hours)",
    minOrderQuantity: 1,
    specifications: [
      { key: "Band Setup", value: "3 Musicians (Vocalist, Guitarist, Saxophone)" },
      { key: "Sets", value: "3 x 45-minute sets with background playlist between" },
      { key: "Equipment", value: "Includes compact Bose PA system and instrument mics" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_sax_1",
      },
    ],
  },
  // 30. Full Bridal Henna Package
  {
    businessName: "Mehendi by Maya",
    categoryName: "Beauty & Grooming",
    title: "Royal Rajasthani Full Bridal Mehendi (Elbow to Feet)",
    description:
      "Intricate bespoke bridal design incorporating couple portraits, barat motifs, skyline silhouettes, and hidden initials. Finished with clove smoke sealing and essential balm.",
    pricingType: "fixed",
    priceMin: "18000",
    priceUnit: "full bridal package",
    minOrderQuantity: 1,
    specifications: [
      { key: "Coverage", value: "Both arms up to elbows + Both feet up to mid-calf" },
      { key: "Duration", value: "4-6 Hours relaxed home or venue application" },
      { key: "Aftercare", value: "Complimentary Lemon-Sugar spray & Eucalyptus sealing oil" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1590144662036-33bf0ebd2c7f?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_bridal_henna_1",
      },
    ],
  },
  // 31. Airbrush Bridal Makeup
  {
    businessName: "Glamour & Glow Makeup",
    categoryName: "Beauty & Grooming",
    title: "Luxury HD Airbrush Bridal Makeup & Architectural Hair Updo",
    description:
      "Sweat-resistant, 18-hour transfer-proof airbrush makeup using Temptu & Charlotte Tilbury products. Includes premium mink lashes, jewelry setting, and dupatta draping.",
    pricingType: "fixed",
    priceMin: "25000",
    priceUnit: "bridal session",
    minOrderQuantity: 1,
    specifications: [
      { key: "Base Technique", value: "Temptu HD Silicone-Based Airbrush" },
      { key: "Hairstyling", value: "International updo with real floral styling" },
      { key: "Included", value: "Dupatta setting, jewelry pinning, touch-up kit" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_makeup_1",
      },
      {
        url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_makeup_2",
      },
    ],
  },
  // 32. Alice Elite VIP Concierge
  {
    businessName: "Alice Elite Events & Management",
    categoryName: "Planning & Coordination",
    title: "Complete Wedding Weekend Master Coordination & VIP Hospitality Concierge",
    description:
      "Stress-free wedding execution with a team of 6 on-site shadow planners. Covers vendor timeline dispatch, VIP airport transfers, guest luggage check-in, and stage cues.",
    pricingType: "starting_from",
    priceMin: "95000",
    priceUnit: "3-day wedding weekend",
    minOrderQuantity: 1,
    specifications: [
      { key: "Planners On-Site", value: "Lead Planner + 5 Dedicated Event Coordinators" },
      { key: "Coverage", value: "Mehendi, Sangeet, Wedding & Reception (72 Hours)" },
      { key: "Included", value: "Master production schedule, radio headsets, hospitality desk" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_alice_concierge_1",
      },
    ],
  },
  // 33. Mercedes S-Class Escort Car
  {
    businessName: "City Ride Rentals",
    categoryName: "Transportation",
    title: "Executive Mercedes-Benz S-Class Bridal Escort Car with White Ribbon",
    description:
      "Chauffeured luxury Mercedes S-Class flagship sedan in diamond white. Decorated with subtle satin bonnet ribbon, chilled bottled water, and phone charging station.",
    pricingType: "fixed",
    priceMin: "35000",
    priceUnit: "day (8 hours / 80km)",
    minOrderQuantity: 1,
    specifications: [
      { key: "Vehicle", value: "Mercedes-Benz S-Class Limousine" },
      { key: "Driver", value: "Uniformed Professional English/Nepali Chauffeur" },
      { key: "Includes", value: "Fuel, Tolls, Floral Ribbon, Chilled Mineral Water" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_mercedes_1",
      },
    ],
  },
  // 34. Vedic Puja Samagri & Copper Havan
  {
    businessName: "Sacred Vows Officiiants",
    categoryName: "Ritual & Ceremony",
    title: "Pure Copper Havan Kund & 108 Herb Vedic Puja Samagri Complete Box",
    description:
      "All-inclusive sacred wedding ritual kit containing heavy solid copper havan kund, pure gir cow ghee, mango wood samidha, Navagraha grains, and brass bell and aarti.",
    pricingType: "fixed",
    priceMin: "12500",
    priceUnit: "complete ritual box",
    minOrderQuantity: 1,
    specifications: [
      { key: "Kund Material", value: "100% Pure Solid Hammered Copper (16x16 inches)" },
      { key: "Samagri", value: "108 Pure Himalayan Herbal Powders & Dry Fruits" },
      { key: "Brass Utensils", value: "Aarti Deepak, Panchpatra, Achmani, Puja Bell" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_havan_1",
      },
    ],
  },
  // 35. Full Theme Wedding Planning
  {
    businessName: "Dream Weaver Events",
    categoryName: "Planning & Coordination",
    title: "Full 3D Conceptual Royal Heritage Theme Wedding Planning Package",
    description:
      "From moodboard and 3D architectural renders to vendor contracting, bespoke artist bookings, and bridal styling consultations. Complete turn-key dream celebration.",
    pricingType: "contact_for_price",
    specifications: [
      { key: "Scope", value: "End-to-End Conceptualization & Execution" },
      { key: "Deliverable", value: "3D Virtual Walkthrough Renderings of Venue" },
      { key: "Coordination", value: "Comprehensive Vendor Negotiations & Management" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80",
        publicId: "seed_marketplace_dream_1",
      },
    ],
  },
];

export async function seedMarketplace(ctx?: Partial<SeedContext>): Promise<void> {
  logger.info("🛒 Seeding marketplace listings...");

  // Load businesses
  const allBusinesses = await db
    .select({
      id: businesses.id,
      businessName: businesses.businessName,
      ownerId: businesses.ownerId,
      categoryId: businesses.categoryId,
      currencyId: businesses.currencyId,
    })
    .from(businesses);

  if (allBusinesses.length === 0) {
    logger.warn("⚠️ No businesses found in database, skipping marketplace seed.");
    return;
  }

  const businessMap = new Map<string, typeof allBusinesses[0]>();
  for (const b of allBusinesses) {
    businessMap.set(b.businessName, b);
  }

  // Load vendor categories
  const allCategories = await db
    .select({ id: vendorCategory.id, name: vendorCategory.name })
    .from(vendorCategory);
  const categoryMap = new Map(allCategories.map((c) => [c.name, c.id]));

  // Default currency (NPR or first)
  const defaultCurrency = await db
    .select({ id: currency.id })
    .from(currency)
    .orderBy(asc(currency.id))
    .limit(1);
  const fallbackCurrencyId = defaultCurrency[0]?.id ?? null;

  // Fallback user if needed
  const defaultUser = await db
    .select({ id: user.id })
    .from(user)
    .orderBy(asc(user.id))
    .limit(1);
  const fallbackUserId = defaultUser[0]?.id ?? null;

  let seededCount = 0;
  const now = new Date();

  for (const item of LISTING_ITEMS) {
    // Find business by exact name or fallback to matching category or any business
    let targetBiz = businessMap.get(item.businessName);
    if (!targetBiz) {
      const catId = categoryMap.get(item.categoryName);
      targetBiz = allBusinesses.find((b) => b.categoryId === catId) || allBusinesses[0];
    }

    if (!targetBiz) continue;

    const categoryId = categoryMap.get(item.categoryName) || targetBiz.categoryId || null;
    const currencyId = targetBiz.currencyId || fallbackCurrencyId;
    const createdByUserId = targetBiz.ownerId || fallbackUserId;
    const coverImageUrl = item.images[0]?.url || null;

    const [listing] = await db
      .insert(marketplaceListing)
      .values({
        businessId: targetBiz.id,
        createdByUserId,
        title: item.title,
        description: item.description,
        pricingType: item.pricingType,
        priceMin: item.priceMin ?? null,
        priceMax: item.priceMax ?? null,
        currencyId,
        priceUnit: item.priceUnit ?? null,
        minOrderQuantity: item.minOrderQuantity ?? null,
        categoryId,
        coverImageUrl,
        status: "published",
        publishedAt: now,
        specifications: item.specifications ?? null,
      })
      .returning();

    if (listing && item.images.length > 0) {
      let sortOrder = 0;
      for (const img of item.images) {
        await db.insert(marketplaceListingImage).values({
          listingId: listing.id,
          mediaUrl: img.url,
          publicId: img.publicId,
          mediaType: "image",
          sortOrder,
          isPrimary: sortOrder === 0,
        });
        sortOrder++;
      }
    }

    seededCount++;
  }

  logger.info(`✅ Successfully seeded ${seededCount} marketplace listings with images.`);
}
