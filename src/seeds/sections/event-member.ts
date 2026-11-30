import db from "@/config/db/index";
import logger from "@/config/logger";
import { event_member_schema } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedEventMembers(ctx: SeedContext): Promise<void> {
    const aliceId = ctx.userMap.get("alice_smith")!;
    const weddingEventId = ctx.weddingEventId!;
    const bobId = ctx.userMap.get("bob_johnson")!;
    const hankId = ctx.userMap.get("hank_taylor")!;
    const ivyId = ctx.userMap.get("ivy_thomas")!;
    const jackId = ctx.userMap.get("jack_white")!;
    const noraId = ctx.userMap.get("nora_jones")!;
    const oliverId = ctx.userMap.get("oliver_twist")!;
    const penelopeId = ctx.userMap.get("penelope_cruz")!;
    const quinnId = ctx.userMap.get("quinn_harley")!;
    const rachelId = ctx.userMap.get("rachel_green")!;
    const lunaId = ctx.userMap.get("luna_morgan")!;
    const oscarId = ctx.userMap.get("oscar_wilde")!;
    const miaId = ctx.userMap.get("mia_anderson")!;
    const leoId = ctx.userMap.get("leo_garcia")!;
    const zaraId = ctx.userMap.get("zara_khan")!;
    const ethanId = ctx.userMap.get("ethan_hunt")!;
    const chloeId = ctx.userMap.get("chloe_bennett")!;
    const ryanId = ctx.userMap.get("ryan_cooper")!;
    const corpEventId = ctx.corpEventId!;
    const davidId = ctx.userMap.get("david_wilson")!;
    const charlieId = ctx.userMap.get("charlie_brown")!;
    const birthdayEventId = ctx.birthdayEventId!;
    const emilyId = ctx.userMap.get("emily_davis")!;
    const anniversaryEventId = ctx.anniversaryEventId!;
    const seminarEventId = ctx.seminarEventId!;
    const frankOrgId = ctx.userMap.get("frank_miller")!;
    const sophiaId = ctx.userMap.get("sophia_patel")!;
    const engagementEventId = ctx.engagementEventId!;
    const rajeshId = ctx.userMap.get("rajesh_kumar")!;
    const priyaId = ctx.userMap.get("priya_sharma")!;
    const babyShowerEventId = ctx.babyShowerEventId!;
    const charityGalaEventId = ctx.charityGalaEventId!;
    const farewellEventId = ctx.farewellEventId!;
    const michaelId = ctx.userMap.get("michael_chen")!;
    const newYearEventId = ctx.newYearEventId!;
    // 10. Seed User-Event Mappings (event_member_schema)
    logger.info("🔗 Mapping users to events...");
    await db.insert(event_member_schema).values([
      // Wedding — Organizer, Collaborator, and ALL 16 guests
      { userId: aliceId, eventId: weddingEventId, role: "organizer", canViewBudget: true, canManageBudget: true },
      { userId: bobId, eventId: weddingEventId, role: "collaborator", canViewBudget: true, canManageBudget: true },
      { userId: hankId, eventId: weddingEventId, role: "guest" },
      { userId: ivyId, eventId: weddingEventId, role: "guest" },
      { userId: jackId, eventId: weddingEventId, role: "guest" },
      { userId: noraId, eventId: weddingEventId, role: "guest" },
      { userId: oliverId, eventId: weddingEventId, role: "guest" },
      { userId: penelopeId, eventId: weddingEventId, role: "guest" },
      { userId: quinnId, eventId: weddingEventId, role: "guest" },
      { userId: rachelId, eventId: weddingEventId, role: "guest" },
      { userId: lunaId, eventId: weddingEventId, role: "guest" },
      { userId: oscarId, eventId: weddingEventId, role: "guest" },
      { userId: miaId, eventId: weddingEventId, role: "guest" },
      { userId: leoId, eventId: weddingEventId, role: "guest" },
      { userId: zaraId, eventId: weddingEventId, role: "guest" },
      { userId: ethanId, eventId: weddingEventId, role: "guest" },
      { userId: chloeId, eventId: weddingEventId, role: "guest" },
      { userId: ryanId, eventId: weddingEventId, role: "guest" },
      // Corp Event
      { userId: bobId, eventId: corpEventId, role: "organizer", canViewBudget: true, canManageBudget: true },
      { userId: aliceId, eventId: corpEventId, role: "speaker" },
      { userId: davidId, eventId: corpEventId, role: "collaborator", canViewBudget: true, canManageBudget: true },
      { userId: penelopeId, eventId: corpEventId, role: "guest" },
      { userId: quinnId, eventId: corpEventId, role: "guest" },
      { userId: rachelId, eventId: corpEventId, role: "guest" },
      { userId: oscarId, eventId: corpEventId, role: "guest" },
      // Birthday
      { userId: charlieId, eventId: birthdayEventId, role: "organizer", canViewBudget: true, canManageBudget: true },
      { userId: hankId, eventId: birthdayEventId, role: "guest" },
      { userId: jackId, eventId: birthdayEventId, role: "guest" },
      { userId: ivyId, eventId: birthdayEventId, role: "guest" },
      { userId: miaId, eventId: birthdayEventId, role: "guest" },
      // Anniversary
      { userId: emilyId, eventId: anniversaryEventId, role: "organizer", canViewBudget: true, canManageBudget: true },
      { userId: aliceId, eventId: anniversaryEventId, role: "guest" },
      { userId: bobId, eventId: anniversaryEventId, role: "guest" },
      { userId: zaraId, eventId: anniversaryEventId, role: "guest" },
      // Seminar
      { userId: davidId, eventId: seminarEventId, role: "organizer", canViewBudget: true, canManageBudget: true },
      { userId: frankOrgId, eventId: seminarEventId, role: "speaker" },
      { userId: ethanId, eventId: seminarEventId, role: "guest" },
      { userId: ryanId, eventId: seminarEventId, role: "guest" },
      // Engagement
      { userId: sophiaId, eventId: engagementEventId, role: "organizer", canViewBudget: true, canManageBudget: true },
      { userId: rajeshId, eventId: engagementEventId, role: "collaborator", canViewBudget: true, canManageBudget: true },
      { userId: lunaId, eventId: engagementEventId, role: "guest" },
      { userId: zaraId, eventId: engagementEventId, role: "guest" },
      { userId: oscarId, eventId: engagementEventId, role: "guest" },
      { userId: leoId, eventId: engagementEventId, role: "guest" },
      { userId: chloeId, eventId: engagementEventId, role: "guest" },
      { userId: ethanId, eventId: engagementEventId, role: "guest" },
      // Baby Shower
      { userId: priyaId, eventId: babyShowerEventId, role: "organizer", canViewBudget: true, canManageBudget: true },
      { userId: chloeId, eventId: babyShowerEventId, role: "collaborator", canViewBudget: true, canManageBudget: true },
      { userId: rachelId, eventId: babyShowerEventId, role: "guest" },
      { userId: noraId, eventId: babyShowerEventId, role: "guest" },
      { userId: lunaId, eventId: babyShowerEventId, role: "guest" },
      { userId: zaraId, eventId: babyShowerEventId, role: "guest" },
      { userId: ivyId, eventId: babyShowerEventId, role: "guest" },
      // Charity Gala
      { userId: priyaId, eventId: charityGalaEventId, role: "organizer", canViewBudget: true, canManageBudget: true },
      { userId: bobId, eventId: charityGalaEventId, role: "collaborator", canViewBudget: true, canManageBudget: true },
      { userId: sophiaId, eventId: charityGalaEventId, role: "speaker" },
      { userId: oliverId, eventId: charityGalaEventId, role: "guest" },
      { userId: penelopeId, eventId: charityGalaEventId, role: "guest" },
      { userId: quinnId, eventId: charityGalaEventId, role: "guest" },
      { userId: rachelId, eventId: charityGalaEventId, role: "guest" },
      // Farewell
      { userId: davidId, eventId: farewellEventId, role: "organizer", canViewBudget: true, canManageBudget: true },
      { userId: rajeshId, eventId: farewellEventId, role: "guest" },
      { userId: ethanId, eventId: farewellEventId, role: "guest" },
      { userId: ryanId, eventId: farewellEventId, role: "guest" },
      { userId: oscarId, eventId: farewellEventId, role: "guest" },
      { userId: quinnId, eventId: farewellEventId, role: "guest" },
      // New Year
      { userId: michaelId, eventId: newYearEventId, role: "organizer", canViewBudget: true, canManageBudget: true },
      { userId: miaId, eventId: newYearEventId, role: "collaborator", canViewBudget: true, canManageBudget: true },
      { userId: charlieId, eventId: newYearEventId, role: "guest" },
      { userId: leoId, eventId: newYearEventId, role: "guest" },
      { userId: hankId, eventId: newYearEventId, role: "guest" },
      { userId: jackId, eventId: newYearEventId, role: "guest" },
    ]);
    logger.info("✅ Event members mapped successfully");

}
