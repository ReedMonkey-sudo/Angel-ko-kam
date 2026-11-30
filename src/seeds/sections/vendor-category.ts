import db from "@/config/db/index";
import logger from "@/config/logger";
import { vendorCategory } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedVendorCategories(ctx: SeedContext): Promise<void> {
    // 4.5. Seed Vendor Categories
    logger.info("🏪 Seeding vendor categories...");
    const vendorCategoriesData = [
      { name: "Venue", shortCode: "venue", icon: "🏛️", iconType: "emoji", parentId: null },
      { name: "Photography & Videography", shortCode: "photo_video", icon: "📸", iconType: "emoji", parentId: null },
      { name: "Beauty & Grooming", shortCode: "beauty", icon: "💄", iconType: "emoji", parentId: null },
      { name: "Food & Catering", shortCode: "food", icon: "🍽️", iconType: "emoji", parentId: null },
      { name: "Music & Entertainment", shortCode: "music", icon: "🎵", iconType: "emoji", parentId: null },
      { name: "Decor & Design", shortCode: "decor", icon: "🎨", iconType: "emoji", parentId: null },
      { name: "Planning & Coordination", shortCode: "planning", icon: "📋", iconType: "emoji", parentId: null },
      { name: "Attire & Accessories", shortCode: "attire", icon: "👗", iconType: "emoji", parentId: null },
      { name: "Jewelry", shortCode: "jewelry", icon: "💍", iconType: "emoji", parentId: null },
      { name: "Invitations & Stationery", shortCode: "invitations", icon: "✉️", iconType: "emoji", parentId: null },
      { name: "Gifts & Favors", shortCode: "gifts", icon: "🎁", iconType: "emoji", parentId: null },
      { name: "Transportation", shortCode: "transport", icon: "🚗", iconType: "emoji", parentId: null },
      { name: "Ritual & Ceremony", shortCode: "ritual", icon: "🕉️", iconType: "emoji", parentId: null },
      { name: "Medical & Security", shortCode: "medical_security", icon: "🛡️", iconType: "emoji", parentId: null },
      { name: "Lighting & AV", shortCode: "lighting_av", icon: "💡", iconType: "emoji", parentId: null },
      { name: "Rental & Equipment", shortCode: "rental", icon: "🔧", iconType: "emoji", parentId: null },
    ];
    const insertedVendorCats = await db.insert(vendorCategory).values(vendorCategoriesData).returning({ id: vendorCategory.id, name: vendorCategory.name });
    const vCatMap = new Map(insertedVendorCats.map(c => [c.name, c.id]));
    ctx.vendorCategoryMap = vCatMap;
    const venueVcatId = vCatMap.get("Venue")!;
    const photoVideoVcatId = vCatMap.get("Photography & Videography")!;
    const beautyVcatId = vCatMap.get("Beauty & Grooming")!;
    const foodVcatId = vCatMap.get("Food & Catering")!;
    const musicVcatId = vCatMap.get("Music & Entertainment")!;
    const decorVcatId = vCatMap.get("Decor & Design")!;
    const planningVcatId = vCatMap.get("Planning & Coordination")!;
    const attireVcatId = vCatMap.get("Attire & Accessories")!;
    const jewelryVcatId = vCatMap.get("Jewelry")!;
    const invitationsVcatId = vCatMap.get("Invitations & Stationery")!;
    const giftsVcatId = vCatMap.get("Gifts & Favors")!;
    const transportVcatId = vCatMap.get("Transportation")!;
    const ritualVcatId = vCatMap.get("Ritual & Ceremony")!;
    const medicalSecurityVcatId = vCatMap.get("Medical & Security")!;
    const lightingAvVcatId = vCatMap.get("Lighting & AV")!;

    await db.insert(vendorCategory).values([
      // Venue subcategories
      { name: "Hotel / Resort", shortCode: "hotel", icon: "🏨", iconType: "emoji", parentId: venueVcatId },
      { name: "Banquet Hall", shortCode: "banquet", icon: "🏰", iconType: "emoji", parentId: venueVcatId },
      { name: "Outdoor Lawn / Garden", shortCode: "outdoor", icon: "🌳", iconType: "emoji", parentId: venueVcatId },
      { name: "Convention Center", shortCode: "convention", icon: "🏢", iconType: "emoji", parentId: venueVcatId },
      // Photography & Videography subcategories
      { name: "Wedding Photography", shortCode: "wedding_photo", icon: "📷", iconType: "emoji", parentId: photoVideoVcatId },
      { name: "Cinematic Videography", shortCode: "cinematic", icon: "🎥", iconType: "emoji", parentId: photoVideoVcatId },
      { name: "Pre-Wedding Shoot", shortCode: "pre_wedding", icon: "💑", iconType: "emoji", parentId: photoVideoVcatId },
      { name: "Candid Photography", shortCode: "candid", icon: "📸", iconType: "emoji", parentId: photoVideoVcatId },
      // Beauty & Grooming subcategories
      { name: "Bridal Makeup", shortCode: "bridal_makeup", icon: "💋", iconType: "emoji", parentId: beautyVcatId },
      { name: "Hairstyling", shortCode: "hairstyling", icon: "💇", iconType: "emoji", parentId: beautyVcatId },
      { name: "Mehendi Artist", shortCode: "mehendi", icon: "🤲", iconType: "emoji", parentId: beautyVcatId },
      { name: "Spa & Grooming", shortCode: "spa", icon: "🧖", iconType: "emoji", parentId: beautyVcatId },
      // Food & Catering subcategories
      { name: "Vegetarian Catering", shortCode: "veg_catering", icon: "🥗", iconType: "emoji", parentId: foodVcatId },
      { name: "Multi-Cuisine Catering", shortCode: "multi_cuisine", icon: "🍛", iconType: "emoji", parentId: foodVcatId },
      { name: "Desserts & Bakery", shortCode: "desserts", icon: "🎂", iconType: "emoji", parentId: foodVcatId },
      { name: "Beverages & Bar", shortCode: "beverages", icon: "🍷", iconType: "emoji", parentId: foodVcatId },
      // Music & Entertainment subcategories
      { name: "DJ", shortCode: "dj", icon: "🎧", iconType: "emoji", parentId: musicVcatId },
      { name: "Live Band", shortCode: "live_band", icon: "🎸", iconType: "emoji", parentId: musicVcatId },
      { name: "Traditional Musicians", shortCode: "traditional", icon: "🪕", iconType: "emoji", parentId: musicVcatId },
      { name: "Dance Performers", shortCode: "dance", icon: "💃", iconType: "emoji", parentId: musicVcatId },
      // Decor & Design subcategories
      { name: "Floral Decor", shortCode: "floral", icon: "🌸", iconType: "emoji", parentId: decorVcatId },
      { name: "Stage Design", shortCode: "stage", icon: "🎭", iconType: "emoji", parentId: decorVcatId },
      { name: "Theme Decor", shortCode: "theme", icon: "✨", iconType: "emoji", parentId: decorVcatId },
      // Planning & Coordination subcategories
      { name: "Wedding Planning", shortCode: "wedding_plan", icon: "📝", iconType: "emoji", parentId: planningVcatId },
      { name: "Event Coordination", shortCode: "coordination", icon: "🤝", iconType: "emoji", parentId: planningVcatId },
      { name: "Destination Planning", shortCode: "destination", icon: "✈️", iconType: "emoji", parentId: planningVcatId },
      // Attire & Accessories subcategories
      { name: "Bridal Wear", shortCode: "bridal_wear", icon: "👰", iconType: "emoji", parentId: attireVcatId },
      { name: "Groom Wear", shortCode: "groom_wear", icon: "🤵", iconType: "emoji", parentId: attireVcatId },
      { name: "Traditional Wear", shortCode: "traditional_wear", icon: "🥻", iconType: "emoji", parentId: attireVcatId },
      // Jewelry subcategories
      { name: "Gold Jewelry", shortCode: "gold", icon: "✨", iconType: "emoji", parentId: jewelryVcatId },
      { name: "Diamond Jewelry", shortCode: "diamond", icon: "💎", iconType: "emoji", parentId: jewelryVcatId },
      { name: "Imitation Jewelry", shortCode: "imitation", icon: "📿", iconType: "emoji", parentId: jewelryVcatId },
      // Invitations & Stationery subcategories
      { name: "Digital Invitations", shortCode: "digital_invite", icon: "📧", iconType: "emoji", parentId: invitationsVcatId },
      { name: "Printed Invitations", shortCode: "printed_invite", icon: "💌", iconType: "emoji", parentId: invitationsVcatId },
      // Gifts & Favors subcategories
      { name: "Gift Hampers", shortCode: "hampers", icon: "🧺", iconType: "emoji", parentId: giftsVcatId },
      { name: "Custom Keepsakes", shortCode: "keepsakes", icon: "🖼️", iconType: "emoji", parentId: giftsVcatId },
      { name: "Return Gifts", shortCode: "return_gifts", icon: "🎀", iconType: "emoji", parentId: giftsVcatId },
      // Transportation subcategories
      { name: "Vehicle Rental", shortCode: "vehicle_rental", icon: "🚙", iconType: "emoji", parentId: transportVcatId },
      { name: "Valet Service", shortCode: "valet", icon: "🅿️", iconType: "emoji", parentId: transportVcatId },
      // Ritual & Ceremony subcategories
      { name: "Pandits / Priests", shortCode: "pandits", icon: "🪔", iconType: "emoji", parentId: ritualVcatId },
      { name: "Puja Items", shortCode: "puja_items", icon: "🌺", iconType: "emoji", parentId: ritualVcatId },
      { name: "Mandap Setup", shortCode: "mandap", icon: "⛩️", iconType: "emoji", parentId: ritualVcatId },
      // Medical & Security subcategories
      { name: "Medical Services", shortCode: "medical", icon: "🚑", iconType: "emoji", parentId: medicalSecurityVcatId },
      { name: "Security Services", shortCode: "security", icon: "👮", iconType: "emoji", parentId: medicalSecurityVcatId },
      // Lighting & AV subcategories
      { name: "Stage Lighting", shortCode: "stage_lighting", icon: "💡", iconType: "emoji", parentId: lightingAvVcatId },
      { name: "Sound Systems", shortCode: "sound", icon: "🔊", iconType: "emoji", parentId: lightingAvVcatId },
      { name: "LED Walls / Screens", shortCode: "led", icon: "🖥️", iconType: "emoji", parentId: lightingAvVcatId },
    ]);
    logger.info(`✅ Seeded ${insertedVendorCats.length + 46} vendor categories (${insertedVendorCats.length} parents + 46 subcategories)`);

}
