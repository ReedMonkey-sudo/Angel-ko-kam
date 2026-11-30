import db from "@/config/db/index";
import logger from "@/config/logger";
import { buisness } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedBusinesses(ctx: SeedContext): Promise<void> {
    const aliceId = ctx.userMap.get("alice_smith")!;
    const evaId = ctx.userMap.get("eva_venue_owner")!;
    const georgeId = ctx.userMap.get("george_resort_owner")!;
    const ninaId = ctx.userMap.get("nina_planner")!;
    const frankId = ctx.userMap.get("frank_caterer")!;
    const kevinId = ctx.userMap.get("kevin_caterer")!;
    const graceId = ctx.userMap.get("grace_photographer")!;
    const lilyId = ctx.userMap.get("lily_florist")!;
    const marcoId = ctx.userMap.get("marco_dj")!;
    const saraId = ctx.userMap.get("sara_makeup")!;
    const tomId = ctx.userMap.get("tom_lighting")!;
    const lensLightOwnerId = ctx.userMap.get("lens_light_owner")!;
    const everafterFilmsOwnerId = ctx.userMap.get("everafter_films_owner")!;
    const pixelStoriesOwnerId = ctx.userMap.get("pixel_stories_owner")!;
    const glowMakeupOwnerId = ctx.userMap.get("glow_makeup_owner")!;
    const flawlessFacesOwnerId = ctx.userMap.get("flawless_faces_owner")!;
    const dreamWeaverOwnerId = ctx.userMap.get("dream_weaver_owner")!;
    const perfectDayOwnerId = ctx.userMap.get("perfect_day_owner")!;
    const aestheticDecorOwnerId = ctx.userMap.get("aesthetic_decor_owner")!;
    const eventAuraOwnerId = ctx.userMap.get("event_aura_owner")!;
    const hennaHavenOwnerId = ctx.userMap.get("henna_haven_owner")!;
    const mehendiMayaOwnerId = ctx.userMap.get("mehendi_maya_owner")!;
    const djSonicOwnerId = ctx.userMap.get("dj_sonic_owner")!;
    const liveWireOwnerId = ctx.userMap.get("live_wire_owner")!;
    const paperPixelsOwnerId = ctx.userMap.get("paper_pixels_owner")!;
    const inviteCoOwnerId = ctx.userMap.get("invite_co_owner")!;
    const giftHamperOwnerId = ctx.userMap.get("gift_hamper_owner")!;
    const customKeepsakesOwnerId = ctx.userMap.get("custom_keepsakes_owner")!;
    const saffronSpiceOwnerId = ctx.userMap.get("saffron_spice_owner")!;
    const royalFeastOwnerId = ctx.userMap.get("royal_feast_owner")!;
    const veggieDelightOwnerId = ctx.userMap.get("veggie_delight_owner")!;
    const bridalTrousseauOwnerId = ctx.userMap.get("bridal_trousseau_owner")!;
    const sherwaniHouseOwnerId = ctx.userMap.get("sherwani_house_owner")!;
    const sparkleJewelryOwnerId = ctx.userMap.get("sparkle_jewelry_owner")!;
    const jewelBoxOwnerId = ctx.userMap.get("jewel_box_owner")!;
    const cityRideOwnerId = ctx.userMap.get("city_ride_owner")!;
    const luxuryWheelsOwnerId = ctx.userMap.get("luxury_wheels_owner")!;
    const himalayanJourneysOwnerId = ctx.userMap.get("himalayan_journeys_owner")!;
    const destinationTravelOwnerId = ctx.userMap.get("destination_travel_owner")!;
    const sacredVowsOwnerId = ctx.userMap.get("sacred_vows_owner")!;
    const vedicCeremonyOwnerId = ctx.userMap.get("vedic_ceremony_owner")!;
    const serenitySpaOwnerId = ctx.userMap.get("serenity_spa_owner")!;
    const groomingLoungeOwnerId = ctx.userMap.get("grooming_lounge_owner")!;
    const rapidMedicsOwnerId = ctx.userMap.get("rapid_medics_owner")!;
    const secureGuardOwnerId = ctx.userMap.get("secure_guard_owner")!;
    const eliteValetOwnerId = ctx.userMap.get("elite_valet_owner")!;
    // 6. Seed Businesses (10 businesses)
    logger.info("🏢 Seeding businesses...");
    const vendorCatMap = ctx.vendorCategoryMap!;

    // Maps each business `category` string to the matching vendor_category name
    // so its id can be attached to business.category_id.
    const bizCategoryToVendorCat: Record<string, string> = {
      "Venue": "Venue",
      "Catering": "Food & Catering",
      "Photography": "Photography & Videography",
      "Decor": "Decor & Design",
      "Music & Entertainment": "Music & Entertainment",
      "Makeup & Beauty": "Beauty & Grooming",
      "Lighting & AV": "Lighting & AV",
      "Photographers & Videographer": "Photography & Videography",
      "Bridal/Makeup Artist": "Beauty & Grooming",
      "Event Planners": "Planning & Coordination",
      "Decorators": "Decor & Design",
      "Mehendi Artist": "Beauty & Grooming",
      "Digital Design, Stationery & Invitations": "Invitations & Stationery",
      "Gifts, favors & custom items": "Gifts & Favors",
      "Food Services": "Food & Catering",
      "Attire & Accessories": "Attire & Accessories",
      "Jewelry & Accessories": "Jewelry",
      "Local Transportation / Vehicle Rental": "Transportation",
      "Tour operators / Travel": "Transportation",
      "Ritual & Ceremony Services": "Ritual & Ceremony",
      "Bridal Grooming": "Beauty & Grooming",
      "Emergency Medical Service": "Medical & Security",
      "Security Service / Valet Service": "Medical & Security",
    };

    // Extra generated Venue businesses (50) to populate the Venue category.
    const venueOwnerPool = [evaId, georgeId, ninaId, frankId, kevinId, graceId, lilyId, marcoId, saraId, tomId];
    const venueBrands = [
      "Apex Celebration Halls", "Royal Heritage Banquet", "Skyline Garden Venue", "Urban Loft Events",
      "Crystal Palace Resort", "Lotus Lakeside Lawn", "Majestic Grand Hotel", "Saffron Courtyard",
      "Blue Diamond Convention", "Emerald Terrace Gardens", "Imperial Banquet House", "Sunrise Hill Resort",
      "Pearl River Venue", "Golden Mandap Hall", "Vinayak Open Lawn", "Celeste Rooftop Venue",
      "Regal Heritage Palace", "Nova City Banquet", "Blissful Garden Resort", "Aangan Traditional Venue",
      "Silver Oaks Convention", "Tulip Terrace Hall", "Himalaya View Banquet", "Riverstone Lawn",
      "Aurora Grand Venue", "Panch Ratan Palace", "Maple Leaf Resort", "Saraswati Open Lawn",
      "Crown Plaza Events", "Jasmine Garden Venue", "Shanti Heritage Hall", "Kailash Mountain Resort",
      "Velvet Rose Banquet", "Surya Lakeside Lawn", "Trinity Convention Center", "Madhuban Garden Venue",
      "Oasis Royal Hall", "Padmini Terrace Resort", "Ganges Heritage Venue", "Summit View Banquet",
      "Lavender Lawn Events", "Chandra Grand Palace", "Green Valley Resort", "Ambar Banquet House",
      "Sagarmatha Open Lawn", "Ritu Raj Heritage", "White Orchid Venue", "Basant Bahar Hall",
      "Indraprastha Convention", "Kanchan Garden Resort",
    ];
    const venueCities = ["Kathmandu", "Lalitpur", "Bhaktapur", "Pokhara", "Koteshwor", "Budhanilkantha", "Jawalakhel", "Thamel", "Lakeside", "Patan"];
    const venueTypes = ["Banquet Hall", "Resort", "Lawn", "Convention Center", "Hotel", "Garden Venue", "Open Terrace", "Heritage Venue"];

    const currencyCodes = ["NPR", "USD", "INR", "EUR", "GBP", "AUD", "CAD", "SGD", "AED", "JPY"];
    const extraVenues = venueBrands.map((brand, i) => {
      const city = venueCities[i % venueCities.length];
      const type = venueTypes[i % venueTypes.length];
      return {
        businessName: brand,
        category: "Venue",
        avatar: `https://example.com/venue-${i + 1}-avatar.jpg`,
        cover: `https://example.com/venue-${i + 1}-cover.jpg`,
        location: `${city}, Nepal`,
        city,
        country: "Nepal",
        legalDocument: `doc-v-${1000 + i}`,
        isVerified: true,
        ownerId: venueOwnerPool[i % venueOwnerPool.length],
        description: `${type} venue for weddings and grand events in ${city}.`,
        priceStartingFrom: 200 + (i % 10) * 50,
        yearsOfExperience: 3 + (i % 12),
        teamSize: 10 + (i % 30),
        serviceArea: city,
        contactPersonName: `${brand} Manager`,
        contactPhone: `+9779800000${String(500 + i).padStart(3, "0")}`,
        email: `${brand.toLowerCase().replace(/[^a-z]/g, "")}@example.com`,
        providesHomeService: false,
        currencyCode: currencyCodes[i % currencyCodes.length],
      };
    });

    const businessesDataRaw = [
      {
        businessName: "Alice Elite Events & Management",
        category: "Event Planners",
        avatar: "https://example.com/alice-avatar.jpg",
        cover: "https://example.com/alice-cover.jpg",
        location: "Durbar Marg, Kathmandu",
        city: "Kathmandu",
        country: "Nepal",
        legalDocument: "doc-alice-001",
        isVerified: true,
        ownerId: aliceId,
        description: "Full-service luxury wedding planning, bespoke event coordination, and styling by Alice Smith.",
        priceStartingFrom: 500,
        yearsOfExperience: 8,
        teamSize: 15,
        serviceArea: "Kathmandu Valley",
        contactPersonName: "Alice Smith",
        contactPhone: "+977-9800000001",
        email: "alice@example.com",
        providesHomeService: true,
        currencyCode: "USD",
      },
      {
        businessName: "Grand Palace Venues",
        category: "Venue",
        avatar: "https://example.com/venue-avatar1.jpg",
        cover: "https://example.com/venue-cover1.jpg",
        location: "Koteshwor, Kathmandu",
        city: "Kathmandu",
        country: "Nepal",
        legalDocument: "doc-12345",
        isVerified: true,
        ownerId: evaId,
        description: "Elegant ballroom and outdoor lawn for grand events.",
        priceStartingFrom: 500,
        yearsOfExperience: 8,
        teamSize: 25,
        serviceArea: "Kathmandu Valley",
        contactPersonName: "Eva Venue Owner",
        contactPhone: "+9779800000010",
        email: "grandpalace@example.com",
        providesHomeService: false,
        currencyCode: "NPR",
      },
      {
        businessName: "Himalayan Luxury Resort & Garden",
        category: "Venue",
        avatar: "https://example.com/venue-avatar2.jpg",
        cover: "https://example.com/venue-cover2.jpg",
        location: "Budhanilkantha, Kathmandu",
        city: "Kathmandu",
        country: "Nepal",
        legalDocument: "doc-99991",
        isVerified: true,
        ownerId: georgeId,
        description: "Breathtaking views and huge lush green gardens.",
        priceStartingFrom: 800,
        yearsOfExperience: 10,
        teamSize: 50,
        serviceArea: "Kathmandu Valley",
        contactPersonName: "George Resort Owner",
        contactPhone: "+9779800000040",
        email: "himalayanresort@example.com",
        providesHomeService: false,
        currencyCode: "INR",
      },
      {
        businessName: "Pokhara Lakeside Banquet",
        category: "Venue",
        avatar: "https://example.com/venue-avatar3.jpg",
        cover: "https://example.com/venue-cover3.jpg",
        location: "Lakeside, Pokhara",
        city: "Pokhara",
        country: "Nepal",
        legalDocument: "doc-88881",
        isVerified: true,
        ownerId: ninaId,
        description: "Stunning lakeside venue with panoramic mountain backdrop. Perfect for destination weddings.",
        priceStartingFrom: 600,
        yearsOfExperience: 6,
        teamSize: 35,
        serviceArea: "Pokhara",
        contactPersonName: "Nina Planner",
        contactPhone: "+9779800000050",
        email: "lakesidebanquet@example.com",
        providesHomeService: false,
        currencyCode: "EUR",
      },
      {
        businessName: "Gourmet Catering & Menus",
        category: "Catering",
        avatar: "https://example.com/cater-avatar1.jpg",
        cover: "https://example.com/cater-cover1.jpg",
        location: "Jawalakhel, Lalitpur",
        city: "Lalitpur",
        country: "Nepal",
        legalDocument: "doc-67890",
        isVerified: true,
        ownerId: frankId,
        description: "5-star multi-cuisine catering service.",
        priceStartingFrom: 150,
        yearsOfExperience: 5,
        teamSize: 40,
        serviceArea: "Kathmandu, Lalitpur",
        contactPersonName: "Frank Caterer",
        contactPhone: "+9779800000011",
        email: "gourmetcatering@example.com",
        providesHomeService: true,
        currencyCode: "USD",
      },
      {
        businessName: "Kathmandu Spices & Buffet",
        category: "Catering",
        avatar: "https://example.com/cater-avatar2.jpg",
        cover: "https://example.com/cater-cover2.jpg",
        location: "Tripureshwor, Kathmandu",
        city: "Kathmandu",
        country: "Nepal",
        legalDocument: "doc-99992",
        isVerified: true,
        ownerId: kevinId,
        description: "Authentic traditional Nepalese and Newari food buffet.",
        priceStartingFrom: 120,
        yearsOfExperience: 4,
        teamSize: 30,
        serviceArea: "Kathmandu, Lalitpur, Bhaktapur",
        contactPersonName: "Kevin Caterer",
        contactPhone: "+9779800000041",
        email: "ktmspices@example.com",
        providesHomeService: true,
        currencyCode: "NPR",
      },
      {
        businessName: "Snapshot Wedding Photography",
        category: "Photography",
        avatar: "https://example.com/photo-avatar.jpg",
        cover: "https://example.com/photo-cover.jpg",
        location: "New Road, Kathmandu",
        city: "Kathmandu",
        country: "Nepal",
        legalDocument: "doc-11111",
        isVerified: true,
        ownerId: graceId,
        description: "Candid and traditional wedding photography.",
        priceStartingFrom: 300,
        yearsOfExperience: 6,
        teamSize: 5,
        serviceArea: "Nepal",
        contactPersonName: "Grace Photographer",
        contactPhone: "+9779800000012",
        email: "snapshot@example.com",
        providesHomeService: true,
        currencyCode: "INR",
      },
      {
        businessName: "Creative Blooms & Decor",
        category: "Decor",
        avatar: "https://example.com/decor-avatar.jpg",
        cover: "https://example.com/decor-cover.jpg",
        location: "Bakhundole, Lalitpur",
        city: "Lalitpur",
        country: "Nepal",
        legalDocument: "doc-11112",
        isVerified: true,
        ownerId: lilyId,
        description: "Luxe flower designs and theme decor styling.",
        priceStartingFrom: 400,
        yearsOfExperience: 7,
        teamSize: 15,
        serviceArea: "Kathmandu, Lalitpur",
        contactPersonName: "Lily Florist",
        contactPhone: "+9779800000042",
        email: "creativeblooms@example.com",
        providesHomeService: true,
        currencyCode: "GBP",
      },
      {
        businessName: "Beats & Rhythms Entertainment",
        category: "Music & Entertainment",
        avatar: "https://example.com/dj-avatar.jpg",
        cover: "https://example.com/dj-cover.jpg",
        location: "Thamel, Kathmandu",
        city: "Kathmandu",
        country: "Nepal",
        legalDocument: "doc-22221",
        isVerified: true,
        ownerId: marcoId,
        description: "Premier DJ, live band, and acoustic entertainment for all event types.",
        priceStartingFrom: 250,
        yearsOfExperience: 9,
        teamSize: 12,
        serviceArea: "Kathmandu Valley",
        contactPersonName: "Marco DJ",
        contactPhone: "+9779800000051",
        email: "beatsrhythms@example.com",
        providesHomeService: false,
        currencyCode: "EUR",
      },
      {
        businessName: "Radiant Glamour Studio",
        category: "Makeup & Beauty",
        avatar: "https://example.com/makeup-avatar.jpg",
        cover: "https://example.com/makeup-cover.jpg",
        location: "Jhamsikhel, Lalitpur",
        city: "Lalitpur",
        country: "Nepal",
        legalDocument: "doc-22222",
        isVerified: true,
        ownerId: saraId,
        description: "Bridal makeup, party glam, and hairstyling with premium products.",
        priceStartingFrom: 200,
        yearsOfExperience: 5,
        teamSize: 8,
        serviceArea: "Kathmandu, Lalitpur",
        contactPersonName: "Sara Makeup Artist",
        contactPhone: "+9779800000052",
        email: "radiantglamour@example.com",
        providesHomeService: true,
        currencyCode: "USD",
      },
      {
        businessName: "Lumina AV Solutions",
        category: "Lighting & AV",
        avatar: "https://example.com/lighting-avatar.jpg",
        cover: "https://example.com/lighting-cover.jpg",
        location: "Putalisadak, Kathmandu",
        city: "Kathmandu",
        country: "Nepal",
        legalDocument: "doc-22223",
        isVerified: true,
        ownerId: tomId,
        description: "Professional stage lighting, LED walls, sound systems, and AV setups for events.",
        priceStartingFrom: 350,
        yearsOfExperience: 8,
        teamSize: 20,
        serviceArea: "Kathmandu Valley, Pokhara",
        contactPersonName: "Tom Lighting",
        contactPhone: "+9779800000053",
        email: "luminaav@example.com",
        providesHomeService: false,
        currencyCode: "AUD",
      },
      // ===== Photographers & Videographer =====
      {
        businessName: "Lens & Light Photography",
        category: "Photographers & Videographer",
        avatar: "https://example.com/lenslight-avatar.jpg",
        cover: "https://example.com/lenslight-cover.jpg",
        location: "New Road, Kathmandu",
        city: "Kathmandu", country: "Nepal", legalDocument: "doc-40001", isVerified: true, ownerId: lensLightOwnerId,
        description: "Cinematic wedding photography and traditional videography.",
        priceStartingFrom: 400, yearsOfExperience: 7, teamSize: 6, serviceArea: "Kathmandu Valley",
        contactPersonName: "Lens Light Manager", contactPhone: "+9779800000201", email: "lenslight@example.com", providesHomeService: true,
        currencyCode: "INR",
      },
      {
        businessName: "EverAfter Films",
        category: "Photographers & Videographer",
        avatar: "https://example.com/everafter-avatar.jpg",
        cover: "https://example.com/everafter-cover.jpg",
        location: "Jhamsikhel, Lalitpur",
        city: "Lalitpur", country: "Nepal", legalDocument: "doc-40002", isVerified: true, ownerId: everafterFilmsOwnerId,
        description: "Modern storytelling and premium wedding films.",
        priceStartingFrom: 600, yearsOfExperience: 5, teamSize: 4, serviceArea: "All Nepal",
        contactPersonName: "EverAfter Manager", contactPhone: "+9779800000202", email: "everafter@example.com", providesHomeService: true,
        currencyCode: "USD",
      },
      {
        businessName: "Pixel Stories",
        category: "Photographers & Videographer",
        avatar: "https://example.com/pixel-avatar.jpg",
        cover: "https://example.com/pixel-cover.jpg",
        location: "Lakeside, Pokhara",
        city: "Pokhara", country: "Nepal", legalDocument: "doc-40003", isVerified: true, ownerId: pixelStoriesOwnerId,
        description: "Destination wedding photography specialists.",
        priceStartingFrom: 500, yearsOfExperience: 4, teamSize: 3, serviceArea: "Pokhara",
        contactPersonName: "Pixel Manager", contactPhone: "+9779800000203", email: "pixelstories@example.com", providesHomeService: true,
        currencyCode: "EUR",
      },

      // ===== Bridal/Makeup Artist =====
      {
        businessName: "Glamour & Glow Makeup",
        category: "Bridal/Makeup Artist",
        avatar: "https://example.com/glow-avatar.jpg",
        cover: "https://example.com/glow-cover.jpg",
        location: "Durbar Marg, Kathmandu",
        city: "Kathmandu", country: "Nepal", legalDocument: "doc-40004", isVerified: true, ownerId: glowMakeupOwnerId,
        description: "HD bridal makeup and party glam using luxury products.",
        priceStartingFrom: 150, yearsOfExperience: 8, teamSize: 5, serviceArea: "Kathmandu Valley",
        contactPersonName: "Glow Manager", contactPhone: "+9779800000204", email: "glowmakeup@example.com", providesHomeService: true,
        currencyCode: "NPR",
      },
      {
        businessName: "Flawless Faces Studio",
        category: "Bridal/Makeup Artist",
        avatar: "https://example.com/flawless-avatar.jpg",
        cover: "https://example.com/flawless-cover.jpg",
        location: "Pulchowk, Lalitpur",
        city: "Lalitpur", country: "Nepal", legalDocument: "doc-40005", isVerified: true, ownerId: flawlessFacesOwnerId,
        description: "Airbrush makeup and traditional bridal looks.",
        priceStartingFrom: 120, yearsOfExperience: 6, teamSize: 4, serviceArea: "Kathmandu, Lalitpur",
        contactPersonName: "Flawless Manager", contactPhone: "+9779800000205", email: "flawlessfaces@example.com", providesHomeService: true,
        currencyCode: "INR",
      },

      // ===== Event Planners =====
      {
        businessName: "Dream Weaver Events",
        category: "Event Planners",
        avatar: "https://example.com/dreamweaver-avatar.jpg",
        cover: "https://example.com/dreamweaver-cover.jpg",
        location: "Naxal, Kathmandu",
        city: "Kathmandu", country: "Nepal", legalDocument: "doc-40006", isVerified: true, ownerId: dreamWeaverOwnerId,
        description: "End-to-end wedding planning and coordination.",
        priceStartingFrom: 1000, yearsOfExperience: 10, teamSize: 15, serviceArea: "Nepal",
        contactPersonName: "Dream Weaver Manager", contactPhone: "+9779800000206", email: "dreamweaver@example.com", providesHomeService: false,
        currencyCode: "USD",
      },
      {
        businessName: "Perfect Day Planners",
        category: "Event Planners",
        avatar: "https://example.com/perfectday-avatar.jpg",
        cover: "https://example.com/perfectday-cover.jpg",
        location: "Lakeside, Pokhara",
        city: "Pokhara", country: "Nepal", legalDocument: "doc-40007", isVerified: true, ownerId: perfectDayOwnerId,
        description: "Destination event and wedding planners.",
        priceStartingFrom: 800, yearsOfExperience: 7, teamSize: 10, serviceArea: "Pokhara",
        contactPersonName: "Perfect Day Manager", contactPhone: "+9779800000207", email: "perfectday@example.com", providesHomeService: false,
        currencyCode: "EUR",
      },

      // ===== Decorators =====
      {
        businessName: "Aesthetic Decor & Florists",
        category: "Decorators",
        avatar: "https://example.com/aesthetic-avatar.jpg",
        cover: "https://example.com/aesthetic-cover.jpg",
        location: "Kapan, Kathmandu",
        city: "Kathmandu", country: "Nepal", legalDocument: "doc-40008", isVerified: true, ownerId: aestheticDecorOwnerId,
        description: "Theme decor, stage design, and floral arrangements.",
        priceStartingFrom: 300, yearsOfExperience: 6, teamSize: 20, serviceArea: "Kathmandu Valley",
        contactPersonName: "Aesthetic Manager", contactPhone: "+9779800000208", email: "aestheticdecor@example.com", providesHomeService: true,
        currencyCode: "GBP",
      },
      {
        businessName: "Event Aura",
        category: "Decorators",
        avatar: "https://example.com/aura-avatar.jpg",
        cover: "https://example.com/aura-cover.jpg",
        location: "Suryabinayak, Bhaktapur",
        city: "Bhaktapur", country: "Nepal", legalDocument: "doc-40009", isVerified: true, ownerId: eventAuraOwnerId,
        description: "Modern minimalist and traditional royal decor.",
        priceStartingFrom: 250, yearsOfExperience: 4, teamSize: 12, serviceArea: "Kathmandu, Bhaktapur",
        contactPersonName: "Event Aura Manager", contactPhone: "+9779800000209", email: "eventaura@example.com", providesHomeService: true,
        currencyCode: "NPR",
      },

      // ===== Mehendi Artist =====
      {
        businessName: "Henna Haven",
        category: "Mehendi Artist",
        avatar: "https://example.com/henna-avatar.jpg",
        cover: "https://example.com/henna-cover.jpg",
        location: "Baneshwor, Kathmandu",
        city: "Kathmandu", country: "Nepal", legalDocument: "doc-40010", isVerified: true, ownerId: hennaHavenOwnerId,
        description: "Intricate Arabic and Indian bridal mehendi designs.",
        priceStartingFrom: 50, yearsOfExperience: 5, teamSize: 3, serviceArea: "Kathmandu Valley",
        contactPersonName: "Henna Haven Manager", contactPhone: "+9779800000210", email: "hennahaven@example.com", providesHomeService: true,
        currencyCode: "INR",
      },
      {
        businessName: "Mehendi by Maya",
        category: "Mehendi Artist",
        avatar: "https://example.com/maya-avatar.jpg",
        cover: "https://example.com/maya-cover.jpg",
        location: "Jawalakhel, Lalitpur",
        city: "Lalitpur", country: "Nepal", legalDocument: "doc-40011", isVerified: true, ownerId: mehendiMayaOwnerId,
        description: "Organic mehendi and personalized motif designs.",
        priceStartingFrom: 40, yearsOfExperience: 3, teamSize: 2, serviceArea: "Lalitpur",
        contactPersonName: "Maya Manager", contactPhone: "+9779800000211", email: "mehendimaya@example.com", providesHomeService: true,
        currencyCode: "NPR",
      },

      // ===== Music & Entertainment =====
      {
        businessName: "DJ Sonic Entertainment",
        category: "Music & Entertainment",
        avatar: "https://example.com/djsonic-avatar.jpg",
        cover: "https://example.com/djsonic-cover.jpg",
        location: "Thamel, Kathmandu",
        city: "Kathmandu", country: "Nepal", legalDocument: "doc-40012", isVerified: true, ownerId: djSonicOwnerId,
        description: "Professional DJ, sound systems, and lighting for events.",
        priceStartingFrom: 200, yearsOfExperience: 8, teamSize: 5, serviceArea: "Kathmandu Valley",
        contactPersonName: "DJ Sonic Manager", contactPhone: "+9779800000212", email: "djsonic@example.com", providesHomeService: false,
        currencyCode: "USD",
      },
      {
        businessName: "Live Wire Band",
        category: "Music & Entertainment",
        avatar: "https://example.com/livewire-avatar.jpg",
        cover: "https://example.com/livewire-cover.jpg",
        location: "Lakeside, Pokhara",
        city: "Pokhara", country: "Nepal", legalDocument: "doc-40013", isVerified: true, ownerId: liveWireOwnerId,
        description: "Live band performing classic rock, pop, and Bollywood hits.",
        priceStartingFrom: 350, yearsOfExperience: 6, teamSize: 6, serviceArea: "Pokhara",
        contactPersonName: "Live Wire Manager", contactPhone: "+9779800000213", email: "livewire@example.com", providesHomeService: false,
        currencyCode: "EUR",
      },

      // ===== Digital Design, Stationery & Invitations =====
      {
        businessName: "Paper & Pixels Studio",
        category: "Digital Design, Stationery & Invitations",
        avatar: "https://example.com/paperpixels-avatar.jpg",
        cover: "https://example.com/paperpixels-cover.jpg",
        location: "Putalisadak, Kathmandu",
        city: "Kathmandu", country: "Nepal", legalDocument: "doc-40014", isVerified: true, ownerId: paperPixelsOwnerId,
        description: "Custom e-invites, wedding cards, and digital stationery design.",
        priceStartingFrom: 30, yearsOfExperience: 5, teamSize: 4, serviceArea: "Nepal",
        contactPersonName: "Paper Pixels Manager", contactPhone: "+9779800000214", email: "paperpixels@example.com", providesHomeService: true,
        currencyCode: "GBP",
      },
      {
        businessName: "The Invitation Co.",
        category: "Digital Design, Stationery & Invitations",
        avatar: "https://example.com/inviteco-avatar.jpg",
        cover: "https://example.com/inviteco-cover.jpg",
        location: "Kupondole, Lalitpur",
        city: "Lalitpur", country: "Nepal", legalDocument: "doc-40015", isVerified: true, ownerId: inviteCoOwnerId,
        description: "Luxury boxed invitations and letterpress printing.",
        priceStartingFrom: 50, yearsOfExperience: 7, teamSize: 8, serviceArea: "Kathmandu Valley",
        contactPersonName: "Invite Co Manager", contactPhone: "+9779800000215", email: "inviteco@example.com", providesHomeService: true,
        currencyCode: "USD",
      },

      // ===== Gifts, favors & custom items =====
      {
        businessName: "The Gift Hamper Co.",
        category: "Gifts, favors & custom items",
        avatar: "https://example.com/gifthamper-avatar.jpg",
        cover: "https://example.com/gifthamper-cover.jpg",
        location: "Dilli Bazar, Kathmandu",
        city: "Kathmandu", country: "Nepal", legalDocument: "doc-40016", isVerified: true, ownerId: giftHamperOwnerId,
        description: "Customized gift hampers, return favors, and personalized items.",
        priceStartingFrom: 15, yearsOfExperience: 4, teamSize: 6, serviceArea: "Kathmandu Valley",
        contactPersonName: "Gift Hamper Manager", contactPhone: "+9779800000216", email: "gifthamper@example.com", providesHomeService: true,
        currencyCode: "CAD",
      },
      {
        businessName: "Custom Keepsakes",
        category: "Gifts, favors & custom items",
        avatar: "https://example.com/keepsakes-avatar.jpg",
        cover: "https://example.com/keepsakes-cover.jpg",
        location: "Suryabinayak, Bhaktapur",
        city: "Bhaktapur", country: "Nepal", legalDocument: "doc-40017", isVerified: true, ownerId: customKeepsakesOwnerId,
        description: "Engraved souvenirs, 3D crystals, and custom mementos.",
        priceStartingFrom: 25, yearsOfExperience: 3, teamSize: 4, serviceArea: "Kathmandu, Bhaktapur",
        contactPersonName: "Keepsakes Manager", contactPhone: "+9779800000217", email: "keepsakes@example.com", providesHomeService: true,
        currencyCode: "INR",
      },

      // ===== Food Services =====
      {
        businessName: "Saffron & Spice Catering",
        category: "Food Services",
        avatar: "https://example.com/saffron-avatar.jpg",
        cover: "https://example.com/saffron-cover.jpg",
        location: "Baluwatar, Kathmandu",
        city: "Kathmandu", country: "Nepal", legalDocument: "doc-40018", isVerified: true, ownerId: saffronSpiceOwnerId,
        description: "Mughlai, Indian, and Continental multi-cuisine catering.",
        priceStartingFrom: 180, yearsOfExperience: 9, teamSize: 30, serviceArea: "Kathmandu Valley",
        contactPersonName: "Saffron Manager", contactPhone: "+9779800000218", email: "saffronspice@example.com", providesHomeService: true,
        currencyCode: "INR",
      },
      {
        businessName: "The Royal Feast Caterers",
        category: "Food Services",
        avatar: "https://example.com/royalfeast-avatar.jpg",
        cover: "https://example.com/royalfeast-cover.jpg",
        location: "Ekantakuna, Lalitpur",
        city: "Lalitpur", country: "Nepal", legalDocument: "doc-40019", isVerified: true, ownerId: royalFeastOwnerId,
        description: "Authentic Nepali, Newari, and Thakali feasts.",
        priceStartingFrom: 150, yearsOfExperience: 12, teamSize: 40, serviceArea: "Kathmandu, Lalitpur",
        contactPersonName: "Royal Feast Manager", contactPhone: "+9779800000219", email: "royalfeast@example.com", providesHomeService: true,
        currencyCode: "NPR",
      },
      {
        businessName: "Veggie Delight Catering",
        category: "Food Services",
        avatar: "https://example.com/veggie-avatar.jpg",
        cover: "https://example.com/veggie-cover.jpg",
        location: "Mahendrapul, Pokhara",
        city: "Pokhara", country: "Nepal", legalDocument: "doc-40020", isVerified: true, ownerId: veggieDelightOwnerId,
        description: "Pure vegetarian and vegan Jain-friendly catering.",
        priceStartingFrom: 120, yearsOfExperience: 5, teamSize: 15, serviceArea: "Pokhara",
        contactPersonName: "Veggie Delight Manager", contactPhone: "+9779800000220", email: "veggiedelight@example.com", providesHomeService: true,
        currencyCode: "INR",
      },

      // ===== Attire & Accessories =====
      {
        businessName: "The Bridal Trousseau",
        category: "Attire & Accessories",
        avatar: "https://example.com/trousseau-avatar.jpg",
        cover: "https://example.com/trousseau-cover.jpg",
        location: "Durbar Marg, Kathmandu",
        city: "Kathmandu", country: "Nepal", legalDocument: "doc-40021", isVerified: true, ownerId: bridalTrousseauOwnerId,
        description: "Designer bridal lehengas, sarees, and evening gowns.",
        priceStartingFrom: 500, yearsOfExperience: 10, teamSize: 12, serviceArea: "Nepal",
        contactPersonName: "Trousseau Manager", contactPhone: "+9779800000221", email: "trousseau@example.com", providesHomeService: false,
        currencyCode: "USD",
      },
      {
        businessName: "Sherwani House",
        category: "Attire & Accessories",
        avatar: "https://example.com/sherwani-avatar.jpg",
        cover: "https://example.com/sherwani-cover.jpg",
        location: "Kumaripati, Lalitpur",
        city: "Lalitpur", country: "Nepal", legalDocument: "doc-40022", isVerified: true, ownerId: sherwaniHouseOwnerId,
        description: "Custom-made sherwanis, suits, and traditional menswear.",
        priceStartingFrom: 300, yearsOfExperience: 8, teamSize: 8, serviceArea: "Kathmandu Valley",
        contactPersonName: "Sherwani Manager", contactPhone: "+9779800000222", email: "sherwanihouse@example.com", providesHomeService: false,
        currencyCode: "INR",
      },

      // ===== Jewelry & Accessories =====
      {
        businessName: "Sparkle Jewelry",
        category: "Jewelry & Accessories",
        avatar: "https://example.com/sparkle-avatar.jpg",
        cover: "https://example.com/sparkle-cover.jpg",
        location: "New Road, Kathmandu",
        city: "Kathmandu", country: "Nepal", legalDocument: "doc-40023", isVerified: true, ownerId: sparkleJewelryOwnerId,
        description: "Diamond and gold bridal jewelry sets.",
        priceStartingFrom: 1000, yearsOfExperience: 15, teamSize: 10, serviceArea: "Nepal",
        contactPersonName: "Sparkle Manager", contactPhone: "+9779800000223", email: "sparklejewelry@example.com", providesHomeService: false,
        currencyCode: "USD",
      },
      {
        businessName: "The Jewel Box",
        category: "Jewelry & Accessories",
        avatar: "https://example.com/jewelbox-avatar.jpg",
        cover: "https://example.com/jewelbox-cover.jpg",
        location: "Patan Dhoka, Lalitpur",
        city: "Lalitpur", country: "Nepal", legalDocument: "doc-40024", isVerified: true, ownerId: jewelBoxOwnerId,
        description: "Traditional Nepali and contemporary imitation jewelry rentals.",
        priceStartingFrom: 50, yearsOfExperience: 5, teamSize: 4, serviceArea: "Kathmandu Valley",
        contactPersonName: "Jewel Box Manager", contactPhone: "+9779800000224", email: "jewelbox@example.com", providesHomeService: false,
        currencyCode: "NPR",
      },

      // ===== Local Transportation / Vehicle Rental =====
      {
        businessName: "City Ride Rentals",
        category: "Local Transportation / Vehicle Rental",
        avatar: "https://example.com/cityride-avatar.jpg",
        cover: "https://example.com/cityride-cover.jpg",
        location: "Kalanki, Kathmandu",
        city: "Kathmandu", country: "Nepal", legalDocument: "doc-40025", isVerified: true, ownerId: cityRideOwnerId,
        description: "Buses, vans, and cars for guest shuttling and logistics.",
        priceStartingFrom: 80, yearsOfExperience: 6, teamSize: 20, serviceArea: "Kathmandu Valley",
        contactPersonName: "City Ride Manager", contactPhone: "+9779800000225", email: "cityride@example.com", providesHomeService: false,
        currencyCode: "NPR",
      },
      {
        businessName: "Luxury Wheels Transport",
        category: "Local Transportation / Vehicle Rental",
        avatar: "https://example.com/luxwheels-avatar.jpg",
        cover: "https://example.com/luxwheels-cover.jpg",
        location: "Maharajgunj, Kathmandu",
        city: "Kathmandu", country: "Nepal", legalDocument: "doc-40026", isVerified: true, ownerId: luxuryWheelsOwnerId,
        description: "Mercedes and BMW sedans for bridal cars and VIP transport.",
        priceStartingFrom: 150, yearsOfExperience: 4, teamSize: 10, serviceArea: "Kathmandu Valley",
        contactPersonName: "Luxury Wheels Manager", contactPhone: "+9779800000226", email: "luxurywheels@example.com", providesHomeService: false,
        currencyCode: "AED",
      },

      // ===== Tour operators / Travel =====
      {
        businessName: "Himalayan Journeys",
        category: "Tour operators / Travel",
        avatar: "https://example.com/himalayan-avatar.jpg",
        cover: "https://example.com/himalayan-cover.jpg",
        location: "Lakeside, Pokhara",
        city: "Pokhara", country: "Nepal", legalDocument: "doc-40027", isVerified: true, ownerId: himalayanJourneysOwnerId,
        description: "Honeymoon packages, trekking, and destination wedding logistics.",
        priceStartingFrom: 400, yearsOfExperience: 10, teamSize: 15, serviceArea: "Nepal",
        contactPersonName: "Himalayan Journeys Manager", contactPhone: "+9779800000227", email: "himalayanjourneys@example.com", providesHomeService: false,
        currencyCode: "USD",
      },
      {
        businessName: "Destination Travel Co.",
        category: "Tour operators / Travel",
        avatar: "https://example.com/desttravel-avatar.jpg",
        cover: "https://example.com/desttravel-cover.jpg",
        location: "Thamel, Kathmandu",
        city: "Kathmandu", country: "Nepal", legalDocument: "doc-40028", isVerified: true, ownerId: destinationTravelOwnerId,
        description: "International honeymoon booking and visa assistance.",
        priceStartingFrom: 600, yearsOfExperience: 8, teamSize: 12, serviceArea: "Nepal",
        contactPersonName: "Destination Travel Manager", contactPhone: "+9779800000228", email: "destinationtravel@example.com", providesHomeService: false,
        currencyCode: "EUR",
      },

      // ===== Ritual & Ceremony Services =====
      {
        businessName: "Sacred Vows Officiiants",
        category: "Ritual & Ceremony Services",
        avatar: "https://example.com/sacredvows-avatar.jpg",
        cover: "https://example.com/sacredvows-cover.jpg",
        location: "Pashupatinath, Kathmandu",
        city: "Kathmandu", country: "Nepal", legalDocument: "doc-40029", isVerified: true, ownerId: sacredVowsOwnerId,
        description: "Experienced pandits for Hindu wedding rituals and pujas.",
        priceStartingFrom: 100, yearsOfExperience: 20, teamSize: 5, serviceArea: "Kathmandu Valley",
        contactPersonName: "Sacred Vows Manager", contactPhone: "+9779800000229", email: "sacredvows@example.com", providesHomeService: false,
        currencyCode: "INR",
      },
      {
        businessName: "Vedic Ceremony Co.",
        category: "Ritual & Ceremony Services",
        avatar: "https://example.com/vedic-avatar.jpg",
        cover: "https://example.com/vedic-cover.jpg",
        location: "Dattatraya, Bhaktapur",
        city: "Bhaktapur", country: "Nepal", legalDocument: "doc-40030", isVerified: true, ownerId: vedicCeremonyOwnerId,
        description: "Arrangements for all ritual items, mandap setup, and priests.",
        priceStartingFrom: 150, yearsOfExperience: 12, teamSize: 8, serviceArea: "Kathmandu, Bhaktapur",
        contactPersonName: "Vedic Manager", contactPhone: "+9779800000230", email: "vedicceremony@example.com", providesHomeService: false,
        currencyCode: "NPR",
      },

      // ===== Bridal Grooming =====
      {
        businessName: "Serenity Spa & Grooming",
        category: "Bridal Grooming",
        avatar: "https://example.com/serenity-avatar.jpg",
        cover: "https://example.com/serenity-cover.jpg",
        location: "Lazimpat, Kathmandu",
        city: "Kathmandu", country: "Nepal", legalDocument: "doc-40031", isVerified: true, ownerId: serenitySpaOwnerId,
        description: "Pre-bridal skincare, spa treatments, and facials.",
        priceStartingFrom: 80, yearsOfExperience: 6, teamSize: 6, serviceArea: "Kathmandu Valley",
        contactPersonName: "Serenity Manager", contactPhone: "+9779800000231", email: "serenityspa@example.com", providesHomeService: true,
        currencyCode: "USD",
      },
      {
        businessName: "The Grooming Lounge",
        category: "Bridal Grooming",
        avatar: "https://example.com/lounge-avatar.jpg",
        cover: "https://example.com/lounge-cover.jpg",
        location: "Jhamsikhel, Lalitpur",
        city: "Lalitpur", country: "Nepal", legalDocument: "doc-40032", isVerified: true, ownerId: groomingLoungeOwnerId,
        description: "Groom's haircut, beard grooming, and facial treatments.",
        priceStartingFrom: 60, yearsOfExperience: 4, teamSize: 3, serviceArea: "Kathmandu, Lalitpur",
        contactPersonName: "Lounge Manager", contactPhone: "+9779800000232", email: "groominglounge@example.com", providesHomeService: true,
        currencyCode: "SGD",
      },

      // ===== Emergency Medical Service =====
      {
        businessName: "Rapid Response Medics",
        category: "Emergency Medical Service",
        avatar: "https://example.com/rapidmedics-avatar.jpg",
        cover: "https://example.com/rapidmedics-cover.jpg",
        location: "Maitighar, Kathmandu",
        city: "Kathmandu", country: "Nepal", legalDocument: "doc-40033", isVerified: true, ownerId: rapidMedicsOwnerId,
        description: "On-site ambulances and medical staff for large events.",
        priceStartingFrom: 200, yearsOfExperience: 5, teamSize: 10, serviceArea: "Kathmandu Valley",
        contactPersonName: "Rapid Medics Manager", contactPhone: "+9779800000233", email: "rapidmedics@example.com", providesHomeService: false,
        currencyCode: "NPR",
      },

      // ===== Security Service / Valet Service =====
      {
        businessName: "SecureGuard Event Security",
        category: "Security Service / Valet Service",
        avatar: "https://example.com/secureguard-avatar.jpg",
        cover: "https://example.com/secureguard-cover.jpg",
        location: "Baneshwor, Kathmandu",
        city: "Kathmandu", country: "Nepal", legalDocument: "doc-40034", isVerified: true, ownerId: secureGuardOwnerId,
        description: "Professional bouncers and crowd management for events.",
        priceStartingFrom: 50, yearsOfExperience: 7, teamSize: 40, serviceArea: "Kathmandu Valley",
        contactPersonName: "SecureGuard Manager", contactPhone: "+9779800000234", email: "secureguard@example.com", providesHomeService: false,
        currencyCode: "NPR",
      },
      {
        businessName: "Elite Valet Parking",
        category: "Security Service / Valet Service",
        avatar: "https://example.com/elitevalet-avatar.jpg",
        cover: "https://example.com/elitevalet-cover.jpg",
        location: "Pulchowk, Lalitpur",
        city: "Lalitpur", country: "Nepal", legalDocument: "doc-40035", isVerified: true, ownerId: eliteValetOwnerId,
        description: "Valet parking services and traffic control for guests.",
        priceStartingFrom: 80, yearsOfExperience: 4, teamSize: 15, serviceArea: "Kathmandu, Lalitpur",
        contactPersonName: "Elite Valet Manager", contactPhone: "+9779800000235", email: "elitevalet@example.com", providesHomeService: false,
        currencyCode: "USD",
      },
    ];

    const defaultNprId = ctx.currencyMap?.get("NPR") ?? null;
    const businessesData = [...extraVenues, ...businessesDataRaw].map((b: any) => {
      const { currencyCode, ...businessFields } = b;
      return {
        ...businessFields,
        categoryId: b.category ? vendorCatMap.get(bizCategoryToVendorCat[b.category]) ?? null : null,
        currencyId: (currencyCode ? ctx.currencyMap?.get(currencyCode) : null) ?? defaultNprId,
      };
    });

    const insertedBusinesses = await db.insert(buisness).values(businessesData).returning({ id: buisness.id, businessName: buisness.businessName });

    // Create a map for easy and safe lookup by business name
    const businessMap = new Map(insertedBusinesses.map(b => [b.businessName, b.id]));
    ctx.businessMap = businessMap;

    const grandPalaceBizId = businessMap.get("Grand Palace Venues")!;
    const himalayanResortBizId = businessMap.get("Himalayan Luxury Resort & Garden")!;
    const lakesideBanquetBizId = businessMap.get("Pokhara Lakeside Banquet")!;
    const gourmetCateringBizId = businessMap.get("Gourmet Catering & Menus")!;
    const ktmSpicesBizId = businessMap.get("Kathmandu Spices & Buffet")!;
    const snapshotPhotoBizId = businessMap.get("Snapshot Wedding Photography")!;
    const creativeBloomsBizId = businessMap.get("Creative Blooms & Decor")!;
    const beatsRhythmsBizId = businessMap.get("Beats & Rhythms Entertainment")!;
    const radiantGlamourBizId = businessMap.get("Radiant Glamour Studio")!;
    const luminaAvBizId = businessMap.get("Lumina AV Solutions")!;

    // Other Categories Business IDs
    const lensLightBizId = businessMap.get("Lens & Light Photography")!;
    const everafterFilmsBizId = businessMap.get("EverAfter Films")!;
    const pixelStoriesBizId = businessMap.get("Pixel Stories")!;

    const glowMakeupBizId = businessMap.get("Glamour & Glow Makeup")!;
    const flawlessFacesBizId = businessMap.get("Flawless Faces Studio")!;

    const dreamWeaverBizId = businessMap.get("Dream Weaver Events")!;
    const perfectDayBizId = businessMap.get("Perfect Day Planners")!;

    const aestheticDecorBizId = businessMap.get("Aesthetic Decor & Florists")!;
    const eventAuraBizId = businessMap.get("Event Aura")!;

    const hennaHavenBizId = businessMap.get("Henna Haven")!;
    const mehendiMayaBizId = businessMap.get("Mehendi by Maya")!;

    const djSonicBizId = businessMap.get("DJ Sonic Entertainment")!;
    const liveWireBizId = businessMap.get("Live Wire Band")!;

    const paperPixelsBizId = businessMap.get("Paper & Pixels Studio")!;
    const inviteCoBizId = businessMap.get("The Invitation Co.")!;

    const giftHamperBizId = businessMap.get("The Gift Hamper Co.")!;
    const customKeepsakesBizId = businessMap.get("Custom Keepsakes")!;

    const saffronSpiceBizId = businessMap.get("Saffron & Spice Catering")!;
    const royalFeastBizId = businessMap.get("The Royal Feast Caterers")!;
    const veggieDelightBizId = businessMap.get("Veggie Delight Catering")!;

    const bridalTrousseauBizId = businessMap.get("The Bridal Trousseau")!;
    const sherwaniHouseBizId = businessMap.get("Sherwani House")!;

    const sparkleJewelryBizId = businessMap.get("Sparkle Jewelry")!;
    const jewelBoxBizId = businessMap.get("The Jewel Box")!;

    const cityRideBizId = businessMap.get("City Ride Rentals")!;
    const luxuryWheelsBizId = businessMap.get("Luxury Wheels Transport")!;

    const himalayanJourneysBizId = businessMap.get("Himalayan Journeys")!;
    const destinationTravelBizId = businessMap.get("Destination Travel Co.")!;

    const sacredVowsBizId = businessMap.get("Sacred Vows Officiiants")!;
    const vedicCeremonyBizId = businessMap.get("Vedic Ceremony Co.")!;

    const serenitySpaBizId = businessMap.get("Serenity Spa & Grooming")!;
    const groomingLoungeBizId = businessMap.get("The Grooming Lounge")!;

    const rapidMedicsBizId = businessMap.get("Rapid Response Medics")!;

    const secureGuardBizId = businessMap.get("SecureGuard Event Security")!;
    const eliteValetBizId = businessMap.get("Elite Valet Parking")!;

    logger.info(`✅ Total businesses seeded: ${insertedBusinesses.length} (including venues and other categories)`);
    logger.info(`✅ Seeded ${insertedBusinesses.length} businesses`);

}
