import db from "@/config/db/index";
import logger from "@/config/logger";
import { menuSchema } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedMenu(ctx: SeedContext): Promise<void> {
    const weddingCateringId = ctx.weddingCateringId!;
    const corpCateringId = ctx.corpCateringId!;
    const bdayCateringId = ctx.bdayCateringId!;
    const engagementCateringId = ctx.engagementCateringId!;
    const babyShowerCateringId = ctx.babyShowerCateringId!;
    const galaCateringId = ctx.galaCateringId!;
    const nyeCateringId = ctx.nyeCateringId!;
    // 19. Seed Menu Items
    logger.info("🥗 Seeding catering menu items...");
    await db.insert(menuSchema).values([
      // Wedding Menu
      { name: "Crispy Vegetable Spring Rolls", description: "Fried spring rolls served with sweet chili sauce.", cateringId: weddingCateringId, type: "Starter", note: "Vegan friendly", guestCount: 150 },
      { name: "Premium Butter Chicken", description: "Rich butter chicken prepared by chef Frank.", cateringId: weddingCateringId, type: "Main Course", note: "Halal chicken", guestCount: 120 },
      { name: "Warm Gulab Jamun", description: "Classic dessert in sweet sugar syrup.", cateringId: weddingCateringId, type: "Dessert", note: "Serve hot", guestCount: 150 },
      // Corp Menu
      { name: "Creamy Chicken Soup", description: "Velvety cream soup with fresh herbs.", cateringId: corpCateringId, type: "Starter", note: "Light and warm", guestCount: 80 },
      { name: "Grilled Salmon with Asparagus", description: "High protein corporate lunch selection.", cateringId: corpCateringId, type: "Main Course", note: "Gluten free", guestCount: 60 },
      // Birthday Menu
      { name: "Chatpate & Pani Puri", description: "Traditional spicy Newari/Nepalese street food style.", cateringId: bdayCateringId, type: "Starter", note: "Spicy", guestCount: 30 },
      { name: "Thakali Khana Set", description: "Rice, black lentil soup, gundruk, and veg curries.", cateringId: bdayCateringId, type: "Main Course", note: "100% vegetarian", guestCount: 30 },
      // Engagement Menu
      { name: "Paneer Tikka Skewers", description: "Marinated cottage cheese grilled to perfection.", cateringId: engagementCateringId, type: "Starter", note: "Vegetarian", guestCount: 100 },
      { name: "Mutton Rogan Josh", description: "Slow-cooked aromatic Kashmiri mutton curry.", cateringId: engagementCateringId, type: "Main Course", note: "Premium cut", guestCount: 80 },
      { name: "Rasgulla & Rabri", description: "Traditional Bengali sweet with thickened milk.", cateringId: engagementCateringId, type: "Dessert", note: "Chilled", guestCount: 100 },
      { name: "Live Pasta Counter", description: "Fresh pasta tossed in choice of sauce at live station.", cateringId: engagementCateringId, type: "Live Station", note: "Customizable", guestCount: 60 },
      // Baby Shower Menu
      { name: "Fresh Fruit Platter", description: "Seasonal fruits beautifully arranged.", cateringId: babyShowerCateringId, type: "Starter", note: "Healthy and fresh", guestCount: 25 },
      { name: "Quiche Lorraine & Salad", description: "Flaky quiche with mixed greens and vinaigrette.", cateringId: babyShowerCateringId, type: "Main Course", note: "Vegetarian option available", guestCount: 25 },
      { name: "Baby-Themed Cupcakes", description: "Adorable pastel cupcakes with baby toppers.", cateringId: babyShowerCateringId, type: "Dessert", note: "Custom designed", guestCount: 25 },
      // Gala Menu
      { name: "Foie Gras Torchon", description: "Luxury French starter with brioche and fig compote.", cateringId: galaCateringId, type: "Starter", note: "Premium", guestCount: 120 },
      { name: "Wagyu Beef Tenderloin", description: "A5 grade wagyu with truffle jus and potato gratin.", cateringId: galaCateringId, type: "Main Course", note: "Chef's special", guestCount: 100 },
      { name: "Crème Brûlée Trio", description: "Vanilla, lavender, and espresso crème brûlée.", cateringId: galaCateringId, type: "Dessert", note: "Elegant finish", guestCount: 120 },
      // New Year Menu
      { name: "Oysters on Half Shell", description: "Fresh oysters with lemon and mignonette.", cateringId: nyeCateringId, type: "Starter", note: "Chilled on ice", guestCount: 200 },
      { name: "Lobster Thermidor", description: "Classic baked lobster with brandy cream sauce.", cateringId: nyeCateringId, type: "Main Course", note: "Pre-order required", guestCount: 150 },
      { name: "Chocolate Fondue Tower", description: "Decadent chocolate fountain with fruits and marshmallows.", cateringId: nyeCateringId, type: "Dessert", note: "Interactive station", guestCount: 200 },
    ]);
    logger.info("✅ Menu items seeded successfully");

}
