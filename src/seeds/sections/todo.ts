import db from "@/config/db/index";
import logger from "@/config/logger";
import { todo } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedTodos(ctx: SeedContext): Promise<void> {
    const weddingEventId = ctx.weddingEventId!;
    const aliceId = ctx.userMap.get("alice_smith")!;
    const bobId = ctx.userMap.get("bob_johnson")!;
    const corpEventId = ctx.corpEventId!;
    const davidId = ctx.userMap.get("david_wilson")!;
    const birthdayEventId = ctx.birthdayEventId!;
    const charlieId = ctx.userMap.get("charlie_brown")!;
    const engagementEventId = ctx.engagementEventId!;
    const sophiaId = ctx.userMap.get("sophia_patel")!;
    const rajeshId = ctx.userMap.get("rajesh_kumar")!;
    const babyShowerEventId = ctx.babyShowerEventId!;
    const priyaId = ctx.userMap.get("priya_sharma")!;
    const charityGalaEventId = ctx.charityGalaEventId!;
    const farewellEventId = ctx.farewellEventId!;
    const ethanId = ctx.userMap.get("ethan_hunt")!;
    const newYearEventId = ctx.newYearEventId!;
    const michaelId = ctx.userMap.get("michael_chen")!;
    const miaId = ctx.userMap.get("mia_anderson")!;
    const hankId = ctx.userMap.get("hank_taylor")!;
    const ivyId = ctx.userMap.get("ivy_thomas")!;
    const jackId = ctx.userMap.get("jack_white")!;
    const noraId = ctx.userMap.get("nora_jones")!;
    const lunaId = ctx.userMap.get("luna_morgan")!;
    // 16. Seed Todos
    logger.info("📝 Seeding todos/tasks...");
    await db.insert(todo).values([
      // Wedding
      { eventId: weddingEventId, title: "Book DJ & Acoustic Band", task: "Contact supplier and pay advanced booking", doneByuserIds: [], assignedTo: aliceId, category: "vendors", createdBy: aliceId, isPriority: true },
      { eventId: weddingEventId, title: "Coordinate Food Tasting Session", task: "Go to Gourmet Catering for menu test with spouse", doneByuserIds: [aliceId], assignedTo: bobId, category: "catering", createdBy: aliceId },
      { eventId: weddingEventId, title: "Finalize Stage Floral Designs", task: "Approve flower decorations with Lily Florist", doneByuserIds: [], assignedTo: aliceId, category: "decor", createdBy: aliceId },
      { eventId: weddingEventId, title: "Confirm Bridal Makeup Trial", task: "Book Sara for bridal makeup trial session next week", doneByuserIds: [], assignedTo: aliceId, category: "vendors", createdBy: aliceId },
      // Corp Event
      { eventId: corpEventId, title: "Send Speaker Invite Letters", task: "Email key speakers for summit schedules", doneByuserIds: [], assignedTo: bobId, category: "invitations", createdBy: bobId, isPriority: true },
      { eventId: corpEventId, title: "Validate AV setup", task: "Test microphones, projectors, and internet routing", doneByuserIds: [bobId], assignedTo: davidId, category: "AV setup", createdBy: bobId },
      { eventId: corpEventId, title: "Order Conference Badge & Lanyards", task: "Print 100 badges with attendee names and company logos", doneByuserIds: [], assignedTo: bobId, category: "logistics", createdBy: bobId },
      // Birthday
      { eventId: birthdayEventId, title: "Order Chocolate Forest Cake", task: "Order and pick up birthday cake", doneByuserIds: [], assignedTo: charlieId, category: "cake", createdBy: charlieId },
      { eventId: birthdayEventId, title: "Set Up Spotify Playlist", task: "Create a collaborative playlist for the party", doneByuserIds: [charlieId], assignedTo: charlieId, category: "music", createdBy: charlieId },
      // Engagement
      { eventId: engagementEventId, title: "Order Engagement Rings", task: "Pick up rings from the jeweler and verify engraving", doneByuserIds: [], assignedTo: sophiaId, category: "shopping", createdBy: sophiaId, isPriority: true },
      { eventId: engagementEventId, title: "Book Photographer for Ceremony", task: "Confirm Grace for the ring exchange photography", doneByuserIds: [sophiaId], assignedTo: sophiaId, category: "vendors", createdBy: sophiaId },
      { eventId: engagementEventId, title: "Arrange Pooja Thali Items", task: "Get flowers, sindoor, diya, and sweets for the ceremony", doneByuserIds: [], assignedTo: rajeshId, category: "logistics", createdBy: rajeshId },
      // Baby Shower
      { eventId: babyShowerEventId, title: "Buy Baby Shower Games Kit", task: "Order baby trivia cards, onesie decorating supplies, and guess-the-belly game", doneByuserIds: [], assignedTo: priyaId, category: "shopping", createdBy: priyaId },
      // Charity Gala
      { eventId: charityGalaEventId, title: "Print Auction Catalogs", task: "Finalize donor auction items and print 150 catalogs", doneByuserIds: [], assignedTo: priyaId, category: "logistics", createdBy: priyaId },
      { eventId: charityGalaEventId, title: "Confirm Celebrity Host", task: "Re-confirm attendance and host script with guest celebrity", doneByuserIds: [priyaId], assignedTo: bobId, category: "vendors", createdBy: priyaId },
      // Farewell
      { eventId: farewellEventId, title: "Prepare Memory Slideshow", task: "Collect photos from colleagues and create a farewell video montage", doneByuserIds: [davidId], assignedTo: ethanId, category: "content", createdBy: davidId },
      // New Year
      { eventId: newYearEventId, title: "Book Fireworks Display", task: "Hire licensed pyrotechnician for midnight countdown fireworks", doneByuserIds: [], assignedTo: michaelId, category: "vendors", createdBy: michaelId },
      { eventId: newYearEventId, title: "Arrange Midnight Champagne Toast", task: "Order 200 glasses of champagne and sparkling cider for non-drinkers", doneByuserIds: [], assignedTo: miaId, category: "catering", createdBy: michaelId },
      // Guest todos — use the new `assignToGuest` + `isComplete` columns
      // (instead of doneByuserIds/assignedGroup) per the guest todo flow.
      { eventId: weddingEventId, title: "Confirm RSVP to Wedding", task: "Send RSVP response for Alice & Hank's wedding", assignedTo: hankId, assignToGuest: true, isComplete: true, isPriority: true, category: "Guest Management", createdBy: hankId },
      { eventId: weddingEventId, title: "Book Travel to Wedding Venue", task: "Arrange transport to Grand Palace for the wedding day", assignedTo: ivyId, assignToGuest: true, isComplete: false, category: "Transport", createdBy: ivyId },
      { eventId: weddingEventId, title: "Prepare Sangeet Dance Performance", task: "Rehearse the group dance routine for the sangeet night", assignedTo: jackId, assignToGuest: true, isComplete: false, category: "Entertainment", createdBy: jackId },
      { eventId: weddingEventId, title: "Choose Wedding Outfit", task: "Finalize and tailor the outfit for the wedding ceremony", assignedTo: noraId, assignToGuest: true, isComplete: true, category: "Planning", createdBy: noraId },
      { eventId: engagementEventId, title: "Pick Engagement Ceremony Outfit", task: "Select and arrange outfit for the engagement ceremony", assignedTo: lunaId, assignToGuest: true, isComplete: false, category: "Planning", createdBy: lunaId },
    ]);
    logger.info("✅ Todos seeded successfully");

}
