import db from "@/config/db/index";
import logger from "@/config/logger";
import { giftCategory, gift } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedGifts(ctx: SeedContext): Promise<void> {
    const weddingEventId = ctx.weddingEventId!;
    const aliceId = ctx.userMap.get("alice_smith")!;
    const corpEventId = ctx.corpEventId!;
    const bobId = ctx.userMap.get("bob_johnson")!;
    const engagementEventId = ctx.engagementEventId!;
    const sophiaId = ctx.userMap.get("sophia_patel")!;
    const babyShowerEventId = ctx.babyShowerEventId!;
    const priyaId = ctx.userMap.get("priya_sharma")!;
    const charityGalaEventId = ctx.charityGalaEventId!;
    const farewellEventId = ctx.farewellEventId!;
    const davidId = ctx.userMap.get("david_wilson")!;
    // 20. Seed Gift Categories & Gifts
    logger.info("🎁 Seeding gifts...");
    const insertedCategories = await db.insert(giftCategory).values([
      // ===== Alice's Wedding Ceremony — 12 gift categories =====
      { name: "Electronic Appliances", eventId: weddingEventId, createdBy: aliceId },
      { name: "Gold and Silver Coins", eventId: weddingEventId, createdBy: aliceId },
      { name: "Home Decor & Furniture", eventId: weddingEventId, createdBy: aliceId },
      { name: "Kitchen Appliances", eventId: weddingEventId, createdBy: aliceId },
      { name: "Luxury Bedding & Linens", eventId: weddingEventId, createdBy: aliceId },
      { name: "Fine Dinnerware & Cutlery", eventId: weddingEventId, createdBy: aliceId },
      { name: "Honeymoon Travel Vouchers", eventId: weddingEventId, createdBy: aliceId },
      { name: "Designer Apparel & Accessories", eventId: weddingEventId, createdBy: aliceId },
      { name: "Art & Collectibles", eventId: weddingEventId, createdBy: aliceId },
      { name: "Wellness & Spa Gifts", eventId: weddingEventId, createdBy: aliceId },
      { name: "Religious & Auspicious Items", eventId: weddingEventId, createdBy: aliceId },
      { name: "Personalized Keepsakes", eventId: weddingEventId, createdBy: aliceId },
      // ===== Other events =====
      { name: "Sponsor Souvenirs", eventId: corpEventId, createdBy: bobId },
      { name: "Engagement Presents", eventId: engagementEventId, createdBy: sophiaId },
      { name: "Baby Gifts", eventId: babyShowerEventId, createdBy: priyaId },
      { name: "Gala Donor Hampers", eventId: charityGalaEventId, createdBy: priyaId },
      { name: "Farewell Mementos", eventId: farewellEventId, createdBy: davidId },
    ]).returning({ id: giftCategory.id, name: giftCategory.name });

    const categoryMap = new Map(insertedCategories.map((c) => [c.name, c.id]));

    const giftResult = await db.insert(gift).values([
      // ===== Wedding: Electronic Appliances (5 gifts) =====
      { name: "Smart TV 55 Inch", category: categoryMap.get("Electronic Appliances")!, count: 1, eventId: weddingEventId, value: 500, createdBy: aliceId },
      { name: "Drip Espresso Machine", category: categoryMap.get("Electronic Appliances")!, count: 2, eventId: weddingEventId, value: 120, createdBy: aliceId },
      { name: "Robot Vacuum Cleaner", category: categoryMap.get("Electronic Appliances")!, count: 1, eventId: weddingEventId, value: 300, createdBy: aliceId },
      { name: "Air Fryer XL", category: categoryMap.get("Electronic Appliances")!, count: 2, eventId: weddingEventId, value: 150, createdBy: aliceId },
      { name: "Bluetooth Soundbar System", category: categoryMap.get("Electronic Appliances")!, count: 2, eventId: weddingEventId, value: 200, createdBy: aliceId },

      // ===== Wedding: Gold and Silver Coins (5 gifts) =====
      { name: "10g Gold Coin", category: categoryMap.get("Gold and Silver Coins")!, count: 3, eventId: weddingEventId, value: 1000, createdBy: aliceId },
      { name: "20g Silver Coin", category: categoryMap.get("Gold and Silver Coins")!, count: 5, eventId: weddingEventId, value: 50, createdBy: aliceId },
      { name: "Gold Bangle Pair", category: categoryMap.get("Gold and Silver Coins")!, count: 1, eventId: weddingEventId, value: 1500, createdBy: aliceId },
      { name: "Silver Pooja Thali Set", category: categoryMap.get("Gold and Silver Coins")!, count: 2, eventId: weddingEventId, value: 80, createdBy: aliceId },
      { name: "Gold-plated Idols Set", category: categoryMap.get("Gold and Silver Coins")!, count: 2, eventId: weddingEventId, value: 120, createdBy: aliceId },

      // ===== Wedding: Home Decor & Furniture (5 gifts) =====
      { name: "Velvet Sofa Set (3+2+1)", category: categoryMap.get("Home Decor & Furniture")!, count: 1, eventId: weddingEventId, value: 800, createdBy: aliceId },
      { name: "Mahogany Coffee Table", category: categoryMap.get("Home Decor & Furniture")!, count: 1, eventId: weddingEventId, value: 250, createdBy: aliceId },
      { name: "Crystal Chandelier", category: categoryMap.get("Home Decor & Furniture")!, count: 1, eventId: weddingEventId, value: 400, createdBy: aliceId },
      { name: "Persian Area Rug 9x12", category: categoryMap.get("Home Decor & Furniture")!, count: 1, eventId: weddingEventId, value: 350, createdBy: aliceId },
      { name: "Framed Wall Art Painting Set", category: categoryMap.get("Home Decor & Furniture")!, count: 2, eventId: weddingEventId, value: 100, createdBy: aliceId },

      // ===== Wedding: Kitchen Appliances (5 gifts) =====
      { name: "Microwave Oven 30L", category: categoryMap.get("Kitchen Appliances")!, count: 1, eventId: weddingEventId, value: 180, createdBy: aliceId },
      { name: "Mixer Grinder Pro", category: categoryMap.get("Kitchen Appliances")!, count: 2, eventId: weddingEventId, value: 90, createdBy: aliceId },
      { name: "Refrigerator Double Door", category: categoryMap.get("Kitchen Appliances")!, count: 1, eventId: weddingEventId, value: 600, createdBy: aliceId },
      { name: "Induction Cooktop Set", category: categoryMap.get("Kitchen Appliances")!, count: 2, eventId: weddingEventId, value: 70, createdBy: aliceId },
      { name: "Dishwasher Stainless Steel", category: categoryMap.get("Kitchen Appliances")!, count: 1, eventId: weddingEventId, value: 450, createdBy: aliceId },

      // ===== Wedding: Luxury Bedding & Linens (4 gifts) =====
      { name: "Egyptian Cotton Sheet Set", category: categoryMap.get("Luxury Bedding & Linens")!, count: 3, eventId: weddingEventId, value: 150, createdBy: aliceId },
      { name: "Silk Duvet Cover King", category: categoryMap.get("Luxury Bedding & Linens")!, count: 2, eventId: weddingEventId, value: 200, createdBy: aliceId },
      { name: "Goose Down Pillows (Pair)", category: categoryMap.get("Luxury Bedding & Linens")!, count: 4, eventId: weddingEventId, value: 80, createdBy: aliceId },
      { name: "Embroidered Bed Runner", category: categoryMap.get("Luxury Bedding & Linens")!, count: 3, eventId: weddingEventId, value: 60, createdBy: aliceId },

      // ===== Wedding: Fine Dinnerware & Cutlery (5 gifts) =====
      { name: "Bone China Dinner Set (24 pcs)", category: categoryMap.get("Fine Dinnerware & Cutlery")!, count: 2, eventId: weddingEventId, value: 220, createdBy: aliceId },
      { name: "Stainless Steel Cutlery Set (36 pcs)", category: categoryMap.get("Fine Dinnerware & Cutlery")!, count: 3, eventId: weddingEventId, value: 90, createdBy: aliceId },
      { name: "Crystal Wine Glasses Set (6)", category: categoryMap.get("Fine Dinnerware & Cutlery")!, count: 4, eventId: weddingEventId, value: 75, createdBy: aliceId },
      { name: "Silver Plated Tea Set", category: categoryMap.get("Fine Dinnerware & Cutlery")!, count: 2, eventId: weddingEventId, value: 130, createdBy: aliceId },
      { name: "Ceramic Serving Bowls Set", category: categoryMap.get("Fine Dinnerware & Cutlery")!, count: 3, eventId: weddingEventId, value: 50, createdBy: aliceId },

      // ===== Wedding: Honeymoon Travel Vouchers (4 gifts) =====
      { name: "Maldives Luxury Resort Voucher", category: categoryMap.get("Honeymoon Travel Vouchers")!, count: 1, eventId: weddingEventId, value: 2500, createdBy: aliceId },
      { name: "Bali Couple Getaway Package", category: categoryMap.get("Honeymoon Travel Vouchers")!, count: 1, eventId: weddingEventId, value: 1800, createdBy: aliceId },
      { name: "Switzerland Alpine Honeymoon Voucher", category: categoryMap.get("Honeymoon Travel Vouchers")!, count: 1, eventId: weddingEventId, value: 3500, createdBy: aliceId },
      { name: "Dubai Desert Safari & Stay Voucher", category: categoryMap.get("Honeymoon Travel Vouchers")!, count: 1, eventId: weddingEventId, value: 1200, createdBy: aliceId },

      // ===== Wedding: Designer Apparel & Accessories (5 gifts) =====
      { name: "Designer Saree Collection (3 pcs)", category: categoryMap.get("Designer Apparel & Accessories")!, count: 2, eventId: weddingEventId, value: 400, createdBy: aliceId },
      { name: "Silk Sherwani Set", category: categoryMap.get("Designer Apparel & Accessories")!, count: 1, eventId: weddingEventId, value: 350, createdBy: aliceId },
      { name: "Luxury Leather Handbag", category: categoryMap.get("Designer Apparel & Accessories")!, count: 2, eventId: weddingEventId, value: 250, createdBy: aliceId },
      { name: "Designer Sunglasses Pair", category: categoryMap.get("Designer Apparel & Accessories")!, count: 3, eventId: weddingEventId, value: 180, createdBy: aliceId },
      { name: "Pashmina Shawl Premium", category: categoryMap.get("Designer Apparel & Accessories")!, count: 4, eventId: weddingEventId, value: 120, createdBy: aliceId },

      // ===== Wedding: Art & Collectibles (4 gifts) =====
      { name: "Hand-Painted Thangka Painting", category: categoryMap.get("Art & Collectibles")!, count: 1, eventId: weddingEventId, value: 500, createdBy: aliceId },
      { name: "Bronze Sculpture Set", category: categoryMap.get("Art & Collectibles")!, count: 1, eventId: weddingEventId, value: 350, createdBy: aliceId },
      { name: "Limited Edition Lithograph Print", category: categoryMap.get("Art & Collectibles")!, count: 2, eventId: weddingEventId, value: 200, createdBy: aliceId },
      { name: "Antique Brass Clock", category: categoryMap.get("Art & Collectibles")!, count: 1, eventId: weddingEventId, value: 280, createdBy: aliceId },

      // ===== Wedding: Wellness & Spa Gifts (4 gifts) =====
      { name: "Couples Spa Retreat Voucher", category: categoryMap.get("Wellness & Spa Gifts")!, count: 2, eventId: weddingEventId, value: 200, createdBy: aliceId },
      { name: "Aromatherapy Essential Oil Set", category: categoryMap.get("Wellness & Spa Gifts")!, count: 5, eventId: weddingEventId, value: 75, createdBy: aliceId },
      { name: "Luxury Bath Hamper", category: categoryMap.get("Wellness & Spa Gifts")!, count: 4, eventId: weddingEventId, value: 100, createdBy: aliceId },
      { name: "Yoga & Meditation Kit", category: categoryMap.get("Wellness & Spa Gifts")!, count: 3, eventId: weddingEventId, value: 90, createdBy: aliceId },

      // ===== Wedding: Religious & Auspicious Items (4 gifts) =====
      { name: "Silver Laxmi Idol", category: categoryMap.get("Religious & Auspicious Items")!, count: 2, eventId: weddingEventId, value: 180, createdBy: aliceId },
      { name: "Brass Temple Set for Home", category: categoryMap.get("Religious & Auspicious Items")!, count: 1, eventId: weddingEventId, value: 250, createdBy: aliceId },
      { name: "Rudraksha Mala Necklace", category: categoryMap.get("Religious & Auspicious Items")!, count: 3, eventId: weddingEventId, value: 60, createdBy: aliceId },
      { name: "Holy Ganga Water Kalash", category: categoryMap.get("Religious & Auspicious Items")!, count: 2, eventId: weddingEventId, value: 40, createdBy: aliceId },

      // ===== Wedding: Personalized Keepsakes (4 gifts) =====
      { name: "Engraved Photo Album Premium", category: categoryMap.get("Personalized Keepsakes")!, count: 2, eventId: weddingEventId, value: 80, createdBy: aliceId },
      { name: "Custom Couple Name Plate", category: categoryMap.get("Personalized Keepsakes")!, count: 1, eventId: weddingEventId, value: 50, createdBy: aliceId },
      { name: "Personalized Wedding Frame Set", category: categoryMap.get("Personalized Keepsakes")!, count: 3, eventId: weddingEventId, value: 65, createdBy: aliceId },
      { name: "Custom Star Map of Wedding Date", category: categoryMap.get("Personalized Keepsakes")!, count: 2, eventId: weddingEventId, value: 70, createdBy: aliceId },

      // ===== Corp Event =====
      { name: "Tech Summit Leather Agenda", category: categoryMap.get("Sponsor Souvenirs")!, count: 50, eventId: corpEventId, value: 20, createdBy: bobId },

      // ===== Engagement =====
      { name: "Crystal Couple Photo Frame", category: categoryMap.get("Engagement Presents")!, count: 5, eventId: engagementEventId, value: 80, createdBy: sophiaId },
      { name: "His & Hers Perfume Set", category: categoryMap.get("Engagement Presents")!, count: 3, eventId: engagementEventId, value: 150, createdBy: sophiaId },

      // ===== Baby Shower =====
      { name: "Baby Care Gift Basket", category: categoryMap.get("Baby Gifts")!, count: 15, eventId: babyShowerEventId, value: 45, createdBy: priyaId },
      { name: "Personalized Baby Blanket", category: categoryMap.get("Baby Gifts")!, count: 10, eventId: babyShowerEventId, value: 35, createdBy: priyaId },

      // ===== Charity Gala =====
      { name: "Premium Donor Hamper", category: categoryMap.get("Gala Donor Hampers")!, count: 20, eventId: charityGalaEventId, value: 100, createdBy: priyaId },

      // ===== Farewell =====
      { name: "Engraved Farewell Plaque", category: categoryMap.get("Farewell Mementos")!, count: 1, eventId: farewellEventId, value: 75, createdBy: davidId },
      { name: "Signed Group Photo Album", category: categoryMap.get("Farewell Mementos")!, count: 1, eventId: farewellEventId, value: 50, createdBy: davidId },
    ]).returning({ id: gift.id });

    const tvGiftId = giftResult[0]!.id;
    const espressoMachineGiftId = giftResult[1]!.id;
    const goldCoinGiftId = giftResult[5]!.id;
    const sofaSetGiftId = giftResult[10]!.id;
    const maldivesVoucherGiftId = giftResult[29]!.id;
    const designerSareeGiftId = giftResult[33]!.id;
    const thangkaPaintingGiftId = giftResult[38]!.id;
    const silverLaxmiIdolGiftId = giftResult[46]!.id;
    const engravedAlbumGiftId = giftResult[50]!.id;
    const agendaGiftId = giftResult[54]!.id;
    const photoFrameGiftId = giftResult[55]!.id;
    const perfumeGiftId = giftResult[56]!.id;
    const babyBasketGiftId = giftResult[57]!.id;
    const donorHamperGiftId = giftResult[59]!.id;
    const farewellPlaqueGiftId = giftResult[60]!.id;
    const photoAlbumGiftId = giftResult[61]!.id;

    ctx.tvGiftId = tvGiftId;
    ctx.espressoMachineGiftId = espressoMachineGiftId;
    ctx.goldCoinGiftId = goldCoinGiftId;
    ctx.sofaSetGiftId = sofaSetGiftId;
    ctx.maldivesVoucherGiftId = maldivesVoucherGiftId;
    ctx.designerSareeGiftId = designerSareeGiftId;
    ctx.thangkaPaintingGiftId = thangkaPaintingGiftId;
    ctx.silverLaxmiIdolGiftId = silverLaxmiIdolGiftId;
    ctx.engravedAlbumGiftId = engravedAlbumGiftId;
    ctx.agendaGiftId = agendaGiftId;
    ctx.photoFrameGiftId = photoFrameGiftId;
    ctx.perfumeGiftId = perfumeGiftId;
    ctx.babyBasketGiftId = babyBasketGiftId;
    ctx.donorHamperGiftId = donorHamperGiftId;
    ctx.farewellPlaqueGiftId = farewellPlaqueGiftId;
    ctx.photoAlbumGiftId = photoAlbumGiftId;
    logger.info("✅ Gift system seeded successfully");

}
