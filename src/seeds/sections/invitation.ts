import db from "@/config/db/index";
import logger from "@/config/logger";
import { invitation } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedInvitations(ctx: SeedContext): Promise<void> {
    const weddingEventId = ctx.weddingEventId!;
    const hankId = ctx.userMap.get("hank_taylor")!;
    const smithFamilyId = ctx.smithFamilyId!;
    const aliceId = ctx.userMap.get("alice_smith")!;
    const suite101Id = ctx.suite101Id!;
    const now = ctx.now!;
    const futureDate = ctx.futureDate!;
    const jackId = ctx.userMap.get("jack_white")!;
    const brownFamilyId = ctx.brownFamilyId!;
    const suite102Id = ctx.suite102Id!;
    const ivyId = ctx.userMap.get("ivy_thomas")!;
    const noraId = ctx.userMap.get("nora_jones")!;
    const taylorFamilyId = ctx.taylorFamilyId!;
    const room103Id = ctx.room103Id!;
    const lunaId = ctx.userMap.get("luna_morgan")!;
    const morganFamilyId = ctx.morganFamilyId!;
    const corpEventId = ctx.corpEventId!;
    const oliverId = ctx.userMap.get("oliver_twist")!;
    const davisFamilyId = ctx.davisFamilyId!;
    const bobId = ctx.userMap.get("bob_johnson")!;
    const villa1Id = ctx.villa1Id!;
    const corporateDate = ctx.corporateDate!;
    const penelopeId = ctx.userMap.get("penelope_cruz")!;
    const villa2Id = ctx.villa2Id!;
    const quinnId = ctx.userMap.get("quinn_harley")!;
    const rachelId = ctx.userMap.get("rachel_green")!;
    const birthdayEventId = ctx.birthdayEventId!;
    const charlieId = ctx.userMap.get("charlie_brown")!;
    const engagementEventId = ctx.engagementEventId!;
    const sophiaId = ctx.userMap.get("sophia_patel")!;
    const lakesideA1Id = ctx.lakesideA1Id!;
    const engagementDate = ctx.engagementDate!;
    const zaraId = ctx.userMap.get("zara_khan")!;
    const sharmaFamilyId = ctx.sharmaFamilyId!;
    const lakesideA2Id = ctx.lakesideA2Id!;
    const oscarId = ctx.userMap.get("oscar_wilde")!;
    const rajeshId = ctx.userMap.get("rajesh_kumar")!;
    const leoId = ctx.userMap.get("leo_garcia")!;
    const garciaFamilyId = ctx.garciaFamilyId!;
    const lakesideB1Id = ctx.lakesideB1Id!;
    const babyShowerEventId = ctx.babyShowerEventId!;
    const chloeId = ctx.userMap.get("chloe_bennett")!;
    const priyaId = ctx.userMap.get("priya_sharma")!;
    const charityGalaEventId = ctx.charityGalaEventId!;
    const resortP1Id = ctx.resortP1Id!;
    const charityGalaDate = ctx.charityGalaDate!;
    const resortP2Id = ctx.resortP2Id!;
    const farewellEventId = ctx.farewellEventId!;
    const davidId = ctx.userMap.get("david_wilson")!;
    const ethanId = ctx.userMap.get("ethan_hunt")!;
    const newYearEventId = ctx.newYearEventId!;
    const michaelId = ctx.userMap.get("michael_chen")!;
    // 14. Seed Invitations (22 invitations)
    logger.info("✉️ Seeding invitations...");
    const invitationResult = await db.insert(invitation).values([
      // Wedding
      {
        invitationName: "Hank Taylor & Spouse",
        status: "accepted",
        notes: "Requires vegetarian meals only.",
        organizerNote: "VIP family guest.",
        role: "Guest",
        category: "VIP",
        eventId: weddingEventId,
        userId: hankId,
        familyId: smithFamilyId,
        invitedBy: aliceId,
        respondedBy: hankId,
        invitationRoomId: suite101Id,
        isArrivalPickupRequired: true,
        isDeparturePickupRequired: true,
        hasCheckedIn: false,
        hasCheckedOut: false,
        isAccomodation: true,
        arrivalLocation: "Kathmandu Airport",
        arrivalDatetime: now,
        departureLocation: "Kathmandu Airport",
        departureDatetime: futureDate,
        numberOfGuests: 2,
        unInvitedSubevent: [],
      },
      {
        invitationName: "Jack White & Family",
        status: "accepted",
        notes: "Excited for the wedding!",
        organizerNote: "Best friend of the groom.",
        role: "Guest",
        category: "Friends",
        eventId: weddingEventId,
        userId: jackId,
        familyId: brownFamilyId,
        invitedBy: aliceId,
        respondedBy: jackId,
        invitationRoomId: suite102Id,
        isArrivalPickupRequired: false,
        isDeparturePickupRequired: false,
        hasCheckedIn: false,
        hasCheckedOut: false,
        isAccomodation: true,
        numberOfGuests: 3,
        unInvitedSubevent: [],
      },
      {
        invitationName: "Ivy Thomas",
        status: "pending",
        notes: "",
        organizerNote: "Co-worker of Alice.",
        role: "Guest",
        category: "Friends",
        eventId: weddingEventId,
        userId: ivyId,
        familyId: null,
        invitedBy: aliceId,
        isArrivalPickupRequired: false,
        isDeparturePickupRequired: false,
        numberOfGuests: 1,
        unInvitedSubevent: [],
      },
      {
        invitationName: "Nora Jones",
        status: "accepted",
        notes: "Arriving late.",
        organizerNote: "Aunt.",
        role: "Guest",
        category: "Bride Family",
        eventId: weddingEventId,
        userId: noraId,
        familyId: taylorFamilyId,
        invitedBy: aliceId,
        respondedBy: noraId,
        invitationRoomId: room103Id,
        isArrivalPickupRequired: false,
        isDeparturePickupRequired: false,
        hasCheckedIn: false,
        hasCheckedOut: false,
        isAccomodation: true,
        numberOfGuests: 2,
        unInvitedSubevent: [],
      },
      {
        invitationName: "Luna Morgan",
        status: "declined",
        notes: "Will be traveling abroad.",
        organizerNote: "College friend.",
        role: "Guest",
        category: "Friends",
        eventId: weddingEventId,
        userId: lunaId,
        familyId: morganFamilyId,
        invitedBy: aliceId,
        respondedBy: lunaId,
        isArrivalPickupRequired: false,
        isDeparturePickupRequired: false,
        isAccomodation: false,
        numberOfGuests: 1,
        unInvitedSubevent: [],
      },
      // Tech Summit
      {
        invitationName: "Oliver Twist (Keynote)",
        status: "accepted",
        notes: "Prefers fish.",
        organizerNote: "Opening speaker.",
        role: "Speaker",
        category: "Keynote Speakers",
        eventId: corpEventId,
        userId: oliverId,
        familyId: davisFamilyId,
        invitedBy: bobId,
        respondedBy: oliverId,
        invitationRoomId: villa1Id,
        isArrivalPickupRequired: true,
        isDeparturePickupRequired: true,
        hasCheckedIn: false,
        hasCheckedOut: false,
        isAccomodation: true,
        arrivalLocation: "Kathmandu Airport",
        arrivalDatetime: corporateDate,
        departureLocation: "Kathmandu Airport",
        departureDatetime: new Date(corporateDate.getTime() + 86400000 * 3),
        numberOfGuests: 1,
        unInvitedSubevent: [],
      },
      {
        invitationName: "Penelope Cruz",
        status: "accepted",
        notes: "Corporate sponsor guest.",
        role: "Guest",
        category: "General Attendees",
        eventId: corpEventId,
        userId: penelopeId,
        familyId: null,
        invitedBy: bobId,
        respondedBy: penelopeId,
        invitationRoomId: villa2Id,
        isArrivalPickupRequired: false,
        isDeparturePickupRequired: false,
        hasCheckedIn: false,
        hasCheckedOut: false,
        isAccomodation: true,
        numberOfGuests: 1,
        unInvitedSubevent: [],
      },
      {
        invitationName: "Quinn Harley",
        status: "pending",
        role: "Guest",
        category: "General Attendees",
        eventId: corpEventId,
        userId: quinnId,
        familyId: null,
        invitedBy: bobId,
        numberOfGuests: 1,
        unInvitedSubevent: [],
      },
      {
        invitationName: "Rachel Green",
        status: "accepted",
        role: "Guest",
        category: "General Attendees",
        eventId: corpEventId,
        userId: rachelId,
        familyId: null,
        invitedBy: bobId,
        respondedBy: rachelId,
        isAccomodation: false,
        numberOfGuests: 1,
        unInvitedSubevent: [],
      },
      // Birthday
      {
        invitationName: "Hank Taylor (Birthday)",
        status: "accepted",
        role: "Guest",
        category: "Friends",
        eventId: birthdayEventId,
        userId: hankId,
        familyId: null,
        invitedBy: charlieId,
        respondedBy: hankId,
        numberOfGuests: 1,
        unInvitedSubevent: [],
      },
      {
        invitationName: "Jack White (Birthday)",
        status: "accepted",
        role: "Guest",
        category: "Friends",
        eventId: birthdayEventId,
        userId: jackId,
        familyId: null,
        invitedBy: charlieId,
        respondedBy: jackId,
        numberOfGuests: 1,
        unInvitedSubevent: [],
      },
      // Engagement
      {
        invitationName: "Luna Morgan (Engagement)",
        status: "accepted",
        notes: "Will bring a gift!",
        role: "Guest",
        category: "Bride Side",
        eventId: engagementEventId,
        userId: lunaId,
        familyId: morganFamilyId,
        invitedBy: sophiaId,
        respondedBy: lunaId,
        invitationRoomId: lakesideA1Id,
        isArrivalPickupRequired: true,
        isDeparturePickupRequired: false,
        hasCheckedIn: false,
        hasCheckedOut: false,
        isAccomodation: true,
        arrivalLocation: "Pokhara Airport",
        arrivalDatetime: engagementDate,
        numberOfGuests: 2,
        unInvitedSubevent: [],
      },
      {
        invitationName: "Zara Khan (Engagement)",
        status: "accepted",
        notes: "Vegetarian only.",
        role: "Guest",
        category: "Mutual Friends",
        eventId: engagementEventId,
        userId: zaraId,
        familyId: sharmaFamilyId,
        invitedBy: sophiaId,
        respondedBy: zaraId,
        invitationRoomId: lakesideA2Id,
        isArrivalPickupRequired: false,
        isDeparturePickupRequired: false,
        hasCheckedIn: false,
        hasCheckedOut: false,
        isAccomodation: true,
        numberOfGuests: 1,
        unInvitedSubevent: [],
      },
      {
        invitationName: "Oscar Wilde (Engagement)",
        status: "pending",
        role: "Guest",
        category: "Groom Side",
        eventId: engagementEventId,
        userId: oscarId,
        familyId: null,
        invitedBy: rajeshId,
        isArrivalPickupRequired: false,
        isDeparturePickupRequired: false,
        numberOfGuests: 2,
        unInvitedSubevent: [],
      },
      {
        invitationName: "Leo Garcia (Engagement)",
        status: "accepted",
        role: "Guest",
        category: "Groom Side",
        eventId: engagementEventId,
        userId: leoId,
        familyId: garciaFamilyId,
        invitedBy: rajeshId,
        respondedBy: leoId,
        invitationRoomId: lakesideB1Id,
        isArrivalPickupRequired: false,
        isDeparturePickupRequired: false,
        isAccomodation: true,
        numberOfGuests: 3,
        unInvitedSubevent: [],
      },
      // Baby Shower
      {
        invitationName: "Chloe Bennett (Baby Shower)",
        status: "accepted",
        notes: "Bringing handmade blanket!",
        role: "Guest",
        category: "Mom's Circle",
        eventId: babyShowerEventId,
        userId: chloeId,
        familyId: null,
        invitedBy: priyaId,
        respondedBy: chloeId,
        numberOfGuests: 1,
        unInvitedSubevent: [],
      },
      {
        invitationName: "Nora Jones (Baby Shower)",
        status: "pending",
        role: "Guest",
        category: "Office Friends",
        eventId: babyShowerEventId,
        userId: noraId,
        familyId: null,
        invitedBy: priyaId,
        numberOfGuests: 1,
        unInvitedSubevent: [],
      },
      // Charity Gala
      {
        invitationName: "Oliver Twist (Gala)",
        status: "accepted",
        notes: "Happy to donate.",
        role: "Guest",
        category: "Donors & Sponsors",
        eventId: charityGalaEventId,
        userId: oliverId,
        familyId: davisFamilyId,
        invitedBy: priyaId,
        respondedBy: oliverId,
        invitationRoomId: resortP1Id,
        isArrivalPickupRequired: true,
        isDeparturePickupRequired: true,
        hasCheckedIn: false,
        hasCheckedOut: false,
        isAccomodation: true,
        arrivalLocation: "Kathmandu Airport",
        arrivalDatetime: charityGalaDate,
        departureLocation: "Kathmandu Airport",
        departureDatetime: new Date(charityGalaDate.getTime() + 86400000),
        numberOfGuests: 1,
        unInvitedSubevent: [],
      },
      {
        invitationName: "Penelope Cruz (Gala)",
        status: "accepted",
        role: "Guest",
        category: "VIP Guests",
        eventId: charityGalaEventId,
        userId: penelopeId,
        familyId: null,
        invitedBy: priyaId,
        respondedBy: penelopeId,
        invitationRoomId: resortP2Id,
        isArrivalPickupRequired: false,
        isDeparturePickupRequired: false,
        isAccomodation: true,
        numberOfGuests: 2,
        unInvitedSubevent: [],
      },
      // Farewell
      {
        invitationName: "Rajesh Kumar (Farewell)",
        status: "accepted",
        notes: "Will miss everyone!",
        role: "Guest",
        category: "Colleagues",
        eventId: farewellEventId,
        userId: rajeshId,
        familyId: null,
        invitedBy: davidId,
        respondedBy: rajeshId,
        numberOfGuests: 1,
        unInvitedSubevent: [],
      },
      {
        invitationName: "Ethan Hunt (Farewell)",
        status: "pending",
        role: "Guest",
        category: "Close Friends",
        eventId: farewellEventId,
        userId: ethanId,
        familyId: null,
        invitedBy: davidId,
        numberOfGuests: 1,
        unInvitedSubevent: [],
      },
      // New Year
      {
        invitationName: "Leo Garcia (NYE)",
        status: "accepted",
        role: "Guest",
        category: "VIP Reserved",
        eventId: newYearEventId,
        userId: leoId,
        familyId: garciaFamilyId,
        invitedBy: michaelId,
        respondedBy: leoId,
        numberOfGuests: 2,
        unInvitedSubevent: [],
      },
    ]).returning({ id: invitation.id });

    const hankWeddingInvId = invitationResult[0]!.id;
    const lunaWeddingInvId = invitationResult[4]!.id;
    const oliverCorpInvId = invitationResult[5]!.id;
    const lunaEngagementInvId = invitationResult[11]!.id;
    const oliverGalaInvId = invitationResult[17]!.id;
    const rajeshFarewellInvId = invitationResult[19]!.id;
    const leoNewYearInvId = invitationResult[21]!.id;

    ctx.hankWeddingInvId = hankWeddingInvId;
    ctx.lunaWeddingInvId = lunaWeddingInvId;
    ctx.oliverCorpInvId = oliverCorpInvId;
    ctx.lunaEngagementInvId = lunaEngagementInvId;
    ctx.oliverGalaInvId = oliverGalaInvId;
    ctx.rajeshFarewellInvId = rajeshFarewellInvId;
    ctx.leoNewYearInvId = leoNewYearInvId;
    logger.info(`✅ Seeded ${invitationResult.length} invitations`);

}
