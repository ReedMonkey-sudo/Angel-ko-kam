import db from "@/config/db/index";
import logger from "@/config/logger";
import { vendor_services_schema } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedVendorServices(ctx: SeedContext): Promise<void> {
    const aliceEliteBizId = ctx.businessMap.get("Alice Elite Events & Management");
    const gourmetCateringBizId = ctx.businessMap.get("Gourmet Catering & Menus")!;
    const ktmSpicesBizId = ctx.businessMap.get("Kathmandu Spices & Buffet")!;
    const snapshotPhotoBizId = ctx.businessMap.get("Snapshot Wedding Photography")!;
    const creativeBloomsBizId = ctx.businessMap.get("Creative Blooms & Decor")!;
    const beatsRhythmsBizId = ctx.businessMap.get("Beats & Rhythms Entertainment")!;
    const radiantGlamourBizId = ctx.businessMap.get("Radiant Glamour Studio")!;
    const luminaAvBizId = ctx.businessMap.get("Lumina AV Solutions")!;
    const lakesideBanquetBizId = ctx.businessMap.get("Pokhara Lakeside Banquet")!;
    const lensLightBizId = ctx.businessMap.get("Lens & Light Photography")!;
    const everafterFilmsBizId = ctx.businessMap.get("EverAfter Films")!;
    const pixelStoriesBizId = ctx.businessMap.get("Pixel Stories")!;
    const glowMakeupBizId = ctx.businessMap.get("Glamour & Glow Makeup")!;
    const flawlessFacesBizId = ctx.businessMap.get("Flawless Faces Studio")!;
    const dreamWeaverBizId = ctx.businessMap.get("Dream Weaver Events")!;
    const perfectDayBizId = ctx.businessMap.get("Perfect Day Planners")!;
    const aestheticDecorBizId = ctx.businessMap.get("Aesthetic Decor & Florists")!;
    const eventAuraBizId = ctx.businessMap.get("Event Aura")!;
    const hennaHavenBizId = ctx.businessMap.get("Henna Haven")!;
    const mehendiMayaBizId = ctx.businessMap.get("Mehendi by Maya")!;
    const djSonicBizId = ctx.businessMap.get("DJ Sonic Entertainment")!;
    const liveWireBizId = ctx.businessMap.get("Live Wire Band")!;
    const paperPixelsBizId = ctx.businessMap.get("Paper & Pixels Studio")!;
    const inviteCoBizId = ctx.businessMap.get("The Invitation Co.")!;
    const giftHamperBizId = ctx.businessMap.get("The Gift Hamper Co.")!;
    const customKeepsakesBizId = ctx.businessMap.get("Custom Keepsakes")!;
    const saffronSpiceBizId = ctx.businessMap.get("Saffron & Spice Catering")!;
    const royalFeastBizId = ctx.businessMap.get("The Royal Feast Caterers")!;
    const veggieDelightBizId = ctx.businessMap.get("Veggie Delight Catering")!;
    const bridalTrousseauBizId = ctx.businessMap.get("The Bridal Trousseau")!;
    const sherwaniHouseBizId = ctx.businessMap.get("Sherwani House")!;
    const sparkleJewelryBizId = ctx.businessMap.get("Sparkle Jewelry")!;
    const jewelBoxBizId = ctx.businessMap.get("The Jewel Box")!;
    const cityRideBizId = ctx.businessMap.get("City Ride Rentals")!;
    const luxuryWheelsBizId = ctx.businessMap.get("Luxury Wheels Transport")!;
    const himalayanJourneysBizId = ctx.businessMap.get("Himalayan Journeys")!;
    const destinationTravelBizId = ctx.businessMap.get("Destination Travel Co.")!;
    const sacredVowsBizId = ctx.businessMap.get("Sacred Vows Officiiants")!;
    const vedicCeremonyBizId = ctx.businessMap.get("Vedic Ceremony Co.")!;
    const serenitySpaBizId = ctx.businessMap.get("Serenity Spa & Grooming")!;
    const groomingLoungeBizId = ctx.businessMap.get("The Grooming Lounge")!;
    const rapidMedicsBizId = ctx.businessMap.get("Rapid Response Medics")!;
    const secureGuardBizId = ctx.businessMap.get("SecureGuard Event Security")!;
    const eliteValetBizId = ctx.businessMap.get("Elite Valet Parking")!;
    // 8. Seed Services details (8 services)
    logger.info("🛠️ Seeding business services specs...");
    await db.insert(vendor_services_schema).values([
      {
        businessId: gourmetCateringBizId,
        artistType: "Caterer",
        stylesSpecialized: "Indian, Chinese, Continental",
        maxBookingsPerDay: 2,
        advanceAmount: 500,
        usesOwnMaterial: true,
        travelCharges: 100,
        portfolioLink: "https://example.com/catering-portfolio",
        availableForDestination: true,
        customizationAvailable: true,
        servesVeg: true,
        minimumOrder: 50,
      },
      {
        businessId: ktmSpicesBizId,
        artistType: "Caterer",
        stylesSpecialized: "Nepalese, Newari, Thakali",
        maxBookingsPerDay: 3,
        advanceAmount: 300,
        usesOwnMaterial: true,
        travelCharges: 50,
        portfolioLink: "https://example.com/ktmspices-portfolio",
        availableForDestination: true,
        customizationAvailable: true,
        servesVeg: true,
        minimumOrder: 30,
      },
      {
        businessId: snapshotPhotoBizId,
        artistType: "Photographer",
        stylesSpecialized: "Candid, Cinematic, Traditional",
        maxBookingsPerDay: 1,
        advanceAmount: 200,
        usesOwnMaterial: true,
        travelCharges: 50,
        portfolioLink: "https://example.com/photography-portfolio",
        availableForDestination: true,
        customizationAvailable: true,
        servesVeg: null,
        minimumOrder: 1,
      },
      {
        businessId: creativeBloomsBizId,
        artistType: "Decorator",
        stylesSpecialized: "Floral, Modern Minimalist, Traditional Royal",
        maxBookingsPerDay: 2,
        advanceAmount: 400,
        usesOwnMaterial: true,
        travelCharges: 80,
        portfolioLink: "https://example.com/decor-portfolio",
        availableForDestination: true,
        customizationAvailable: true,
        servesVeg: null,
        minimumOrder: 1,
      },
      {
        businessId: beatsRhythmsBizId,
        artistType: "DJ / Musician",
        stylesSpecialized: "EDM, Bollywood, Nepali Folk Fusion, Jazz",
        maxBookingsPerDay: 1,
        advanceAmount: 300,
        usesOwnMaterial: true,
        travelCharges: 60,
        portfolioLink: "https://example.com/dj-portfolio",
        availableForDestination: true,
        customizationAvailable: true,
        servesVeg: null,
        minimumOrder: 1,
      },
      {
        businessId: radiantGlamourBizId,
        artistType: "Makeup Artist",
        stylesSpecialized: "Bridal HD, Airbrush, Party Glam, Traditional",
        maxBookingsPerDay: 3,
        advanceAmount: 150,
        usesOwnMaterial: true,
        travelCharges: 40,
        portfolioLink: "https://example.com/makeup-portfolio",
        availableForDestination: true,
        customizationAvailable: true,
        servesVeg: null,
        minimumOrder: 1,
      },
      {
        businessId: luminaAvBizId,
        artistType: "AV & Lighting Technician",
        stylesSpecialized: "Stage Lighting, LED Walls, Concert Sound, Projector Setup",
        maxBookingsPerDay: 1,
        advanceAmount: 500,
        usesOwnMaterial: true,
        travelCharges: 100,
        portfolioLink: "https://example.com/lighting-portfolio",
        availableForDestination: false,
        customizationAvailable: true,
        servesVeg: null,
        minimumOrder: 1,
      },
      {
        businessId: lakesideBanquetBizId,
        artistType: "Event Planner",
        stylesSpecialized: "Destination Weddings, Corporate Retreats, Theme Parties",
        maxBookingsPerDay: 1,
        advanceAmount: 600,
        usesOwnMaterial: false,
        travelCharges: 200,
        portfolioLink: "https://example.com/planner-portfolio",
        availableForDestination: true,
        customizationAvailable: true,
        servesVeg: null,
        minimumOrder: 1,
      },
      // Photographers
      {
        businessId: lensLightBizId,
        artistType: "Photographer",
        stylesSpecialized: "Cinematic, Traditional, Pre-Wedding",
        maxBookingsPerDay: 1, advanceAmount: 200, usesOwnMaterial: true, travelCharges: 50,
        portfolioLink: "https://example.com/lenslight-portfolio",
        availableForDestination: true, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },
      {
        businessId: everafterFilmsBizId,
        artistType: "Videographer",
        stylesSpecialized: "Cinematic, Drone, Story-telling",
        maxBookingsPerDay: 1, advanceAmount: 300, usesOwnMaterial: true, travelCharges: 80,
        portfolioLink: "https://example.com/everafter-portfolio",
        availableForDestination: true, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },
      {
        businessId: pixelStoriesBizId,
        artistType: "Photographer",
        stylesSpecialized: "Destination, Candid, Pre-Wedding",
        maxBookingsPerDay: 1, advanceAmount: 250, usesOwnMaterial: true, travelCharges: 100,
        portfolioLink: "https://example.com/pixelstories-portfolio",
        availableForDestination: true, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },

      // Makeup Artists
      {
        businessId: glowMakeupBizId,
        artistType: "Makeup Artist",
        stylesSpecialized: "HD Bridal, Airbrush, Party Glam",
        maxBookingsPerDay: 2, advanceAmount: 100, usesOwnMaterial: true, travelCharges: 20,
        portfolioLink: "https://example.com/glowmakeup-portfolio",
        availableForDestination: true, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },
      {
        businessId: flawlessFacesBizId,
        artistType: "Makeup Artist",
        stylesSpecialized: "Airbrush, Traditional, Engagement",
        maxBookingsPerDay: 3, advanceAmount: 80, usesOwnMaterial: true, travelCharges: 15,
        portfolioLink: "https://example.com/flawlessfaces-portfolio",
        availableForDestination: false, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },

      // Event Planners
      ...(aliceEliteBizId ? [{
        businessId: aliceEliteBizId,
        artistType: "Event Planner",
        stylesSpecialized: "Luxury Weddings, Bespoke Event Management, Theme Decor",
        maxBookingsPerDay: 2, advanceAmount: 300, usesOwnMaterial: true, travelCharges: 50,
        portfolioLink: "https://example.com/alice-portfolio",
        availableForDestination: true, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      }] : []),
      {
        businessId: dreamWeaverBizId,
        artistType: "Event Planner",
        stylesSpecialized: "Weddings, Corporate, Theme Parties",
        maxBookingsPerDay: 1, advanceAmount: 500, usesOwnMaterial: false, travelCharges: 100,
        portfolioLink: "https://example.com/dreamweaver-portfolio",
        availableForDestination: true, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },
      {
        businessId: perfectDayBizId,
        artistType: "Event Planner",
        stylesSpecialized: "Destination Weddings, Intimate Gatherings",
        maxBookingsPerDay: 1, advanceAmount: 400, usesOwnMaterial: false, travelCharges: 50,
        portfolioLink: "https://example.com/perfectday-portfolio",
        availableForDestination: true, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },

      // Decorators
      {
        businessId: aestheticDecorBizId,
        artistType: "Decorator",
        stylesSpecialized: "Floral, Stage Design, Theme Decor",
        maxBookingsPerDay: 2, advanceAmount: 150, usesOwnMaterial: true, travelCharges: 30,
        portfolioLink: "https://example.com/aestheticdecor-portfolio",
        availableForDestination: true, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },
      {
        businessId: eventAuraBizId,
        artistType: "Decorator",
        stylesSpecialized: "Modern Minimalist, Royal Traditional",
        maxBookingsPerDay: 2, advanceAmount: 120, usesOwnMaterial: true, travelCharges: 40,
        portfolioLink: "https://example.com/eventaura-portfolio",
        availableForDestination: false, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },

      // Mehendi Artists
      {
        businessId: hennaHavenBizId,
        artistType: "Mehendi Artist",
        stylesSpecialized: "Arabic, Indian Bridal, Indo-Arabic Fusion",
        maxBookingsPerDay: 2, advanceAmount: 20, usesOwnMaterial: true, travelCharges: 10,
        portfolioLink: "https://example.com/hennahaven-portfolio",
        availableForDestination: true, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },
      {
        businessId: mehendiMayaBizId,
        artistType: "Mehendi Artist",
        stylesSpecialized: "Organic, Personalized Motifs",
        maxBookingsPerDay: 3, advanceAmount: 15, usesOwnMaterial: true, travelCharges: 10,
        portfolioLink: "https://example.com/mehendimaya-portfolio",
        availableForDestination: false, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },

      // Music & Entertainment
      {
        businessId: djSonicBizId,
        artistType: "DJ / Musician",
        stylesSpecialized: "Bollywood, EDM, Top 40",
        maxBookingsPerDay: 1, advanceAmount: 100, usesOwnMaterial: true, travelCharges: 40,
        portfolioLink: "https://example.com/djsonic-portfolio",
        availableForDestination: true, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },
      {
        businessId: liveWireBizId,
        artistType: "DJ / Musician",
        stylesSpecialized: "Live Band, Rock, Bollywood",
        maxBookingsPerDay: 1, advanceAmount: 150, usesOwnMaterial: true, travelCharges: 50,
        portfolioLink: "https://example.com/livewire-portfolio",
        availableForDestination: false, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },

      // Digital Design & Invitations
      {
        businessId: paperPixelsBizId,
        artistType: "Graphic Designer / Stationery",
        stylesSpecialized: "E-Invites, Wedding Cards, Digital Stationery",
        maxBookingsPerDay: 5, advanceAmount: 10, usesOwnMaterial: false, travelCharges: 0,
        portfolioLink: "https://example.com/paperpixels-portfolio",
        availableForDestination: true, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },
      {
        businessId: inviteCoBizId,
        artistType: "Graphic Designer / Stationery",
        stylesSpecialized: "Luxury Boxed, Letterpress, Foil Printing",
        maxBookingsPerDay: 3, advanceAmount: 25, usesOwnMaterial: true, travelCharges: 10,
        portfolioLink: "https://example.com/inviteco-portfolio",
        availableForDestination: false, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },

      // Gifts & Favors
      {
        businessId: giftHamperBizId,
        artistType: "Gift Supplier",
        stylesSpecialized: "Custom Hampers, Return Favors, Personalized Items",
        maxBookingsPerDay: 5, advanceAmount: 10, usesOwnMaterial: true, travelCharges: 20,
        portfolioLink: "https://example.com/gifthamper-portfolio",
        availableForDestination: false, customizationAvailable: true, servesVeg: null, minimumOrder: 10,
      },
      {
        businessId: customKeepsakesBizId,
        artistType: "Gift Supplier",
        stylesSpecialized: "Engraved Souvenirs, 3D Crystals, Custom Mementos",
        maxBookingsPerDay: 5, advanceAmount: 15, usesOwnMaterial: true, travelCharges: 15,
        portfolioLink: "https://example.com/keepsakes-portfolio",
        availableForDestination: false, customizationAvailable: true, servesVeg: null, minimumOrder: 5,
      },

      // Food Services
      {
        businessId: saffronSpiceBizId,
        artistType: "Caterer",
        stylesSpecialized: "Mughlai, Indian, Continental",
        maxBookingsPerDay: 2, advanceAmount: 200, usesOwnMaterial: true, travelCharges: 30,
        portfolioLink: "https://example.com/saffronspice-portfolio",
        availableForDestination: true, customizationAvailable: true, servesVeg: true, minimumOrder: 50,
      },
      {
        businessId: royalFeastBizId,
        artistType: "Caterer",
        stylesSpecialized: "Nepali, Newari, Thakali",
        maxBookingsPerDay: 3, advanceAmount: 150, usesOwnMaterial: true, travelCharges: 20,
        portfolioLink: "https://example.com/royalfeast-portfolio",
        availableForDestination: true, customizationAvailable: true, servesVeg: true, minimumOrder: 30,
      },
      {
        businessId: veggieDelightBizId,
        artistType: "Caterer",
        stylesSpecialized: "Pure Veg, Vegan, Jain",
        maxBookingsPerDay: 2, advanceAmount: 100, usesOwnMaterial: true, travelCharges: 15,
        portfolioLink: "https://example.com/veggiedelight-portfolio",
        availableForDestination: false, customizationAvailable: true, servesVeg: true, minimumOrder: 25,
      },

      // Attire & Accessories
      {
        businessId: bridalTrousseauBizId,
        artistType: "Boutique / Tailor",
        stylesSpecialized: "Lehengas, Sarees, Gowns",
        maxBookingsPerDay: 5, advanceAmount: 100, usesOwnMaterial: true, travelCharges: 0,
        portfolioLink: "https://example.com/trousseau-portfolio",
        availableForDestination: false, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },
      {
        businessId: sherwaniHouseBizId,
        artistType: "Boutique / Tailor",
        stylesSpecialized: "Sherwanis, Suits, Kurta Pajamas",
        maxBookingsPerDay: 5, advanceAmount: 80, usesOwnMaterial: true, travelCharges: 0,
        portfolioLink: "https://example.com/sherwanihouse-portfolio",
        availableForDestination: false, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },

      // Jewelry & Accessories
      {
        businessId: sparkleJewelryBizId,
        artistType: "Jeweler",
        stylesSpecialized: "Diamond, Gold, Bridal Sets",
        maxBookingsPerDay: 10, advanceAmount: 200, usesOwnMaterial: true, travelCharges: 0,
        portfolioLink: "https://example.com/sparklejewelry-portfolio",
        availableForDestination: false, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },
      {
        businessId: jewelBoxBizId,
        artistType: "Jeweler",
        stylesSpecialized: "Traditional Nepali, Imitation, Rentals",
        maxBookingsPerDay: 10, advanceAmount: 20, usesOwnMaterial: true, travelCharges: 0,
        portfolioLink: "https://example.com/jewelbox-portfolio",
        availableForDestination: false, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },

      // Local Transportation / Vehicle Rental
      {
        businessId: cityRideBizId,
        artistType: "Transport Provider",
        stylesSpecialized: "Buses, Vans, Cars",
        maxBookingsPerDay: 5, advanceAmount: 50, usesOwnMaterial: true, travelCharges: 20,
        portfolioLink: "https://example.com/cityride-portfolio",
        availableForDestination: false, customizationAvailable: false, servesVeg: null, minimumOrder: 1,
      },
      {
        businessId: luxuryWheelsBizId,
        artistType: "Transport Provider",
        stylesSpecialized: "Mercedes, BMW, Luxury Sedans",
        maxBookingsPerDay: 3, advanceAmount: 80, usesOwnMaterial: true, travelCharges: 30,
        portfolioLink: "https://example.com/luxurywheels-portfolio",
        availableForDestination: false, customizationAvailable: false, servesVeg: null, minimumOrder: 1,
      },

      // Tour operators / Travel
      {
        businessId: himalayanJourneysBizId,
        artistType: "Travel Agent",
        stylesSpecialized: "Honeymoon Packages, Trekking, Destination Logistics",
        maxBookingsPerDay: 2, advanceAmount: 150, usesOwnMaterial: false, travelCharges: 0,
        portfolioLink: "https://example.com/himalayanjourneys-portfolio",
        availableForDestination: true, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },
      {
        businessId: destinationTravelBizId,
        artistType: "Travel Agent",
        stylesSpecialized: "International Honeymoon, Visa Assistance",
        maxBookingsPerDay: 3, advanceAmount: 200, usesOwnMaterial: false, travelCharges: 0,
        portfolioLink: "https://example.com/destinationtravel-portfolio",
        availableForDestination: true, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },

      // Ritual & Ceremony Services
      {
        businessId: sacredVowsBizId,
        artistType: "Pandit / Officiant",
        stylesSpecialized: "Hindu Weddings, Pujas, Vedic Rituals",
        maxBookingsPerDay: 2, advanceAmount: 30, usesOwnMaterial: false, travelCharges: 10,
        portfolioLink: "https://example.com/sacredvows-portfolio",
        availableForDestination: true, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },
      {
        businessId: vedicCeremonyBizId,
        artistType: "Pandit / Officiant",
        stylesSpecialized: "Ritual Items, Mandap Setup, Priests",
        maxBookingsPerDay: 2, advanceAmount: 50, usesOwnMaterial: true, travelCharges: 15,
        portfolioLink: "https://example.com/vedicceremony-portfolio",
        availableForDestination: false, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },

      // Bridal Grooming
      {
        businessId: serenitySpaBizId,
        artistType: "Grooming Specialist",
        stylesSpecialized: "Pre-Bridal Skincare, Spa Treatments, Facials",
        maxBookingsPerDay: 4, advanceAmount: 30, usesOwnMaterial: true, travelCharges: 10,
        portfolioLink: "https://example.com/serenityspa-portfolio",
        availableForDestination: false, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },
      {
        businessId: groomingLoungeBizId,
        artistType: "Grooming Specialist",
        stylesSpecialized: "Groom Haircut, Beard Grooming, Facials",
        maxBookingsPerDay: 5, advanceAmount: 20, usesOwnMaterial: true, travelCharges: 10,
        portfolioLink: "https://example.com/groominglounge-portfolio",
        availableForDestination: false, customizationAvailable: true, servesVeg: null, minimumOrder: 1,
      },

      // Emergency Medical Service
      {
        businessId: rapidMedicsBizId,
        artistType: "Paramedic / Medical Team",
        stylesSpecialized: "On-site Ambulance, First Aid, Emergency Response",
        maxBookingsPerDay: 2, advanceAmount: 100, usesOwnMaterial: true, travelCharges: 50,
        portfolioLink: "https://example.com/rapidmedics-portfolio",
        availableForDestination: false, customizationAvailable: false, servesVeg: null, minimumOrder: 1,
      },

      // Security Service / Valet Service
      {
        businessId: secureGuardBizId,
        artistType: "Security Provider",
        stylesSpecialized: "Bouncers, Crowd Management, Event Security",
        maxBookingsPerDay: 3, advanceAmount: 50, usesOwnMaterial: false, travelCharges: 20,
        portfolioLink: "https://example.com/secureguard-portfolio",
        availableForDestination: false, customizationAvailable: true, servesVeg: null, minimumOrder: 2,
      },
      {
        businessId: eliteValetBizId,
        artistType: "Security Provider",
        stylesSpecialized: "Valet Parking, Traffic Control",
        maxBookingsPerDay: 3, advanceAmount: 40, usesOwnMaterial: true, travelCharges: 15,
        portfolioLink: "https://example.com/elitevalet-portfolio",
        availableForDestination: false, customizationAvailable: false, servesVeg: null, minimumOrder: 2,
      }
    ]);
    logger.info("✅ Services details added successfully");

}
