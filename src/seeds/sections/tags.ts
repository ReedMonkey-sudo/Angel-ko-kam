import db from "@/config/db/index";
import logger from "@/config/logger";
import { tagsTable } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedTags(ctx: SeedContext): Promise<void> {
    const aliceEliteBizId = ctx.businessMap.get("Alice Elite Events & Management");
    const grandPalaceBizId = ctx.businessMap.get("Grand Palace Venues")!;
    const himalayanResortBizId = ctx.businessMap.get("Himalayan Luxury Resort & Garden")!;
    const lakesideBanquetBizId = ctx.businessMap.get("Pokhara Lakeside Banquet")!;
    const gourmetCateringBizId = ctx.businessMap.get("Gourmet Catering & Menus")!;
    const ktmSpicesBizId = ctx.businessMap.get("Kathmandu Spices & Buffet")!;
    const snapshotPhotoBizId = ctx.businessMap.get("Snapshot Wedding Photography")!;
    const creativeBloomsBizId = ctx.businessMap.get("Creative Blooms & Decor")!;
    const beatsRhythmsBizId = ctx.businessMap.get("Beats & Rhythms Entertainment")!;
    const radiantGlamourBizId = ctx.businessMap.get("Radiant Glamour Studio")!;
    const luminaAvBizId = ctx.businessMap.get("Lumina AV Solutions")!;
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
    // 6.5. Seed Business Tags
    logger.info("🏷️ Seeding business tags...");
    const tagsData = [
      { tag: "Luxury", businessId: grandPalaceBizId },
      { tag: "Elegant", businessId: grandPalaceBizId },
      { tag: "Spacious", businessId: grandPalaceBizId },
      { tag: "Mountain View", businessId: himalayanResortBizId },
      { tag: "Garden Wedding", businessId: himalayanResortBizId },
      { tag: "Lakeside", businessId: lakesideBanquetBizId },
      { tag: "Scenic", businessId: lakesideBanquetBizId },
      { tag: "Fine Dining", businessId: gourmetCateringBizId },
      { tag: "Multi-Cuisine", businessId: gourmetCateringBizId },
      { tag: "Authentic Nepali", businessId: ktmSpicesBizId },
      { tag: "Budget Friendly", businessId: ktmSpicesBizId },
      { tag: "Candid", businessId: snapshotPhotoBizId },
      { tag: "Professional", businessId: snapshotPhotoBizId },
      { tag: "Creative", businessId: creativeBloomsBizId },
      { tag: "Floral Designs", businessId: creativeBloomsBizId },
      { tag: "High Energy", businessId: beatsRhythmsBizId },
      { tag: "Party", businessId: beatsRhythmsBizId },
      { tag: "Bridal", businessId: radiantGlamourBizId },
      { tag: "HD Makeup", businessId: radiantGlamourBizId },
      { tag: "AV Setup", businessId: luminaAvBizId },
      { tag: "Lighting Expert", businessId: luminaAvBizId },
      { tag: "Cinematic", businessId: lensLightBizId },
      { tag: "Drone Photography", businessId: everafterFilmsBizId },
      { tag: "Destination", businessId: pixelStoriesBizId },
      { tag: "Airbrush", businessId: glowMakeupBizId },
      { tag: "Traditional", businessId: flawlessFacesBizId },
      ...(aliceEliteBizId ? [
        { tag: "Luxury Events", businessId: aliceEliteBizId },
        { tag: "Wedding Planner", businessId: aliceEliteBizId },
        { tag: "Full Coordination", businessId: aliceEliteBizId },
      ] : []),
      { tag: "End-to-End Planning", businessId: dreamWeaverBizId },
      { tag: "Destination Wedding", businessId: perfectDayBizId },
      { tag: "Theme Decor", businessId: aestheticDecorBizId },
      { tag: "Minimalist", businessId: eventAuraBizId },
      { tag: "Intricate Designs", businessId: hennaHavenBizId },
      { tag: "Organic Henna", businessId: mehendiMayaBizId },
      { tag: "Bollywood Beats", businessId: djSonicBizId },
      { tag: "Live Band", businessId: liveWireBizId },
      { tag: "E-Invites", businessId: paperPixelsBizId },
      { tag: "Luxury Printing", businessId: inviteCoBizId },
      { tag: "Custom Hampers", businessId: giftHamperBizId },
      { tag: "Personalized", businessId: customKeepsakesBizId },
      { tag: "Mughlai Cuisine", businessId: saffronSpiceBizId },
      { tag: "Newari Feast", businessId: royalFeastBizId },
      { tag: "Vegan Friendly", businessId: veggieDelightBizId },
      { tag: "Designer Wear", businessId: bridalTrousseauBizId },
      { tag: "Custom Tailoring", businessId: sherwaniHouseBizId },
      { tag: "Diamond", businessId: sparkleJewelryBizId },
      { tag: "Traditional Jewelry", businessId: jewelBoxBizId },
      { tag: "Guest Transport", businessId: cityRideBizId },
      { tag: "Luxury Cars", businessId: luxuryWheelsBizId },
      { tag: "Honeymoon Packages", businessId: himalayanJourneysBizId },
      { tag: "International Travel", businessId: destinationTravelBizId },
      { tag: "Pandits", businessId: sacredVowsBizId },
      { tag: "Vedic Rituals", businessId: vedicCeremonyBizId },
      { tag: "Spa", businessId: serenitySpaBizId },
      { tag: "Grooming", businessId: groomingLoungeBizId },
      { tag: "Ambulance", businessId: rapidMedicsBizId },
      { tag: "Event Security", businessId: secureGuardBizId },
      { tag: "Valet Parking", businessId: eliteValetBizId },
    ];
    await db.insert(tagsTable).values(tagsData);
    logger.info(`✅ Seeded ${tagsData.length} business tags`);

}
