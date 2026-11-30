import db from "@/config/db/index";
import logger from "@/config/logger";
import { eq } from "drizzle-orm";
import { family, user } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedFamilies(ctx: SeedContext): Promise<void> {
    const aliceId = ctx.userMap.get("alice_smith")!;
    const bobId = ctx.userMap.get("bob_johnson")!;
    const charlieId = ctx.userMap.get("charlie_brown")!;
    const davidId = ctx.userMap.get("david_wilson")!;
    const hankId = ctx.userMap.get("hank_taylor")!;
    const jackId = ctx.userMap.get("jack_white")!;
    const georgeId = ctx.userMap.get("george_resort_owner")!;
    const oliverId = ctx.userMap.get("oliver_twist")!;
    const sophiaId = ctx.userMap.get("sophia_patel")!;
    const michaelId = ctx.userMap.get("michael_chen")!;
    const priyaId = ctx.userMap.get("priya_sharma")!;
    const rajeshId = ctx.userMap.get("rajesh_kumar")!;
    const lunaId = ctx.userMap.get("luna_morgan")!;
    const leoId = ctx.userMap.get("leo_garcia")!;
    const noraId = ctx.userMap.get("nora_jones")!;
    const miaId = ctx.userMap.get("mia_anderson")!;
    const zaraId = ctx.userMap.get("zara_khan")!;
    const chloeId = ctx.userMap.get("chloe_bennett")!;
    const ryanId = ctx.userMap.get("ryan_cooper")!;
    const ethanId = ctx.userMap.get("ethan_hunt")!;
    // 3. Seed Families (14 families)
    logger.info("👨‍👩‍👧‍👦 Seeding families...");
    const familiesData = [
      { familyName: "The Smiths", createdBy: aliceId },
      { familyName: "The Johnsons", createdBy: bobId },
      { familyName: "The Browns", createdBy: charlieId },
      { familyName: "The Wilsons", createdBy: davidId },
      { familyName: "The Taylors", createdBy: hankId },
      { familyName: "The Whites", createdBy: jackId },
      { familyName: "The Millers", createdBy: georgeId },
      { familyName: "The Davis Family", createdBy: oliverId },
      { familyName: "The Patels", createdBy: sophiaId },
      { familyName: "The Chens", createdBy: michaelId },
      { familyName: "The Sharmas", createdBy: priyaId },
      { familyName: "The Kumars", createdBy: rajeshId },
      { familyName: "The Morgans", createdBy: lunaId },
      { familyName: "The Garcias", createdBy: leoId },
    ];
    const insertedFamilies = await db.insert(family).values(familiesData).returning({ id: family.id, familyName: family.familyName });
    logger.info(`✅ Seeded ${insertedFamilies.length} families`);

    const smithFamilyId = insertedFamilies[0]!.id;
    const johnsonFamilyId = insertedFamilies[1]!.id;
    const brownFamilyId = insertedFamilies[2]!.id;
    const wilsonFamilyId = insertedFamilies[3]!.id;
    const taylorFamilyId = insertedFamilies[4]!.id;
    const whiteFamilyId = insertedFamilies[5]!.id;
    const millerFamilyId = insertedFamilies[6]!.id;
    const davisFamilyId = insertedFamilies[7]!.id;
    const patelFamilyId = insertedFamilies[8]!.id;
    const chenFamilyId = insertedFamilies[9]!.id;
    const sharmaFamilyId = insertedFamilies[10]!.id;
    const kumarFamilyId = insertedFamilies[11]!.id;
    const morganFamilyId = insertedFamilies[12]!.id;
    const garciaFamilyId = insertedFamilies[13]!.id;

    ctx.smithFamilyId = smithFamilyId;
    ctx.brownFamilyId = brownFamilyId;
    ctx.taylorFamilyId = taylorFamilyId;
    ctx.morganFamilyId = morganFamilyId;
    ctx.davisFamilyId = davisFamilyId;
    ctx.sharmaFamilyId = sharmaFamilyId;
    ctx.garciaFamilyId = garciaFamilyId;

    // Update users with their familyIds and relations
    await db.update(user).set({ familyId: smithFamilyId, relation: "Head" }).where(eq(user.id, aliceId));
    await db.update(user).set({ familyId: johnsonFamilyId, relation: "Head" }).where(eq(user.id, bobId));
    await db.update(user).set({ familyId: brownFamilyId, relation: "Head" }).where(eq(user.id, charlieId));
    await db.update(user).set({ familyId: wilsonFamilyId, relation: "Head" }).where(eq(user.id, davidId));
    await db.update(user).set({ familyId: smithFamilyId, relation: "Spouse" }).where(eq(user.id, hankId));
    await db.update(user).set({ familyId: brownFamilyId, relation: "Sibling" }).where(eq(user.id, jackId));
    await db.update(user).set({ familyId: taylorFamilyId, relation: "Head" }).where(eq(user.id, noraId));
    await db.update(user).set({ familyId: davisFamilyId, relation: "Head" }).where(eq(user.id, oliverId));
    await db.update(user).set({ familyId: patelFamilyId, relation: "Head" }).where(eq(user.id, sophiaId));
    await db.update(user).set({ familyId: chenFamilyId, relation: "Head" }).where(eq(user.id, michaelId));
    await db.update(user).set({ familyId: sharmaFamilyId, relation: "Head" }).where(eq(user.id, priyaId));
    await db.update(user).set({ familyId: kumarFamilyId, relation: "Head" }).where(eq(user.id, rajeshId));
    await db.update(user).set({ familyId: morganFamilyId, relation: "Head" }).where(eq(user.id, lunaId));
    await db.update(user).set({ familyId: garciaFamilyId, relation: "Head" }).where(eq(user.id, leoId));
    // Spouse relations
    await db.update(user).set({ familyId: patelFamilyId, relation: "Spouse" }).where(eq(user.id, lunaId));
    await db.update(user).set({ familyId: chenFamilyId, relation: "Spouse" }).where(eq(user.id, miaId));
    await db.update(user).set({ familyId: sharmaFamilyId, relation: "Sibling" }).where(eq(user.id, zaraId));
    await db.update(user).set({ familyId: kumarFamilyId, relation: "Spouse" }).where(eq(user.id, chloeId));
    await db.update(user).set({ familyId: morganFamilyId, relation: "Spouse" }).where(eq(user.id, ryanId));
    await db.update(user).set({ familyId: garciaFamilyId, relation: "Sibling" }).where(eq(user.id, ethanId));

}
