import db from "@/config/db/index";
import logger from "@/config/logger";
import { event } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedEvents(ctx: SeedContext): Promise<void> {
    const aliceId = ctx.userMap.get("alice_smith")!;
    const grandPalaceBizId = ctx.businessMap.get("Grand Palace Venues")!;
    const grandBallroomVenueId = ctx.grandBallroomVenueId!;
    const bobId = ctx.userMap.get("bob_johnson")!;
    const himalayanResortBizId = ctx.businessMap.get("Himalayan Luxury Resort & Garden")!;
    const resortVenueId = ctx.resortVenueId!;
    const charlieId = ctx.userMap.get("charlie_brown")!;
    const emilyId = ctx.userMap.get("emily_davis")!;
    const davidId = ctx.userMap.get("david_wilson")!;
    const sophiaId = ctx.userMap.get("sophia_patel")!;
    const lakesideBanquetBizId = ctx.businessMap.get("Pokhara Lakeside Banquet")!;
    const lakesideVenueId = ctx.lakesideVenueId!;
    const priyaId = ctx.userMap.get("priya_sharma")!;
    const michaelId = ctx.userMap.get("michael_chen")!;
    // 9. Seed Events (10 events)
    logger.info("📅 Seeding events...");
    const now = new Date();
    const futureDate = new Date();
    futureDate.setDate(now.getDate() + 30);
    const corporateDate = new Date();
    corporateDate.setDate(now.getDate() + 45);
    const birthdayDate = new Date();
    birthdayDate.setDate(now.getDate() + 10);
    const anniversaryDate = new Date();
    anniversaryDate.setDate(now.getDate() + 60);
    const engagementDate = new Date();
    engagementDate.setDate(now.getDate() + 20);
    const babyShowerDate = new Date();
    babyShowerDate.setDate(now.getDate() + 15);
    const charityGalaDate = new Date();
    charityGalaDate.setDate(now.getDate() + 50);
    const farewellDate = new Date();
    farewellDate.setDate(now.getDate() + 5);
    const newYearDate = new Date();
    newYearDate.setMonth(11);
    newYearDate.setDate(31);
    const pujaDate = new Date();
    pujaDate.setDate(now.getDate() + 25);

    ctx.now = now;
    ctx.futureDate = futureDate;
    ctx.corporateDate = corporateDate;
    ctx.birthdayDate = birthdayDate;
    ctx.engagementDate = engagementDate;
    ctx.babyShowerDate = babyShowerDate;
    ctx.charityGalaDate = charityGalaDate;
    ctx.newYearDate = newYearDate;

    const eventsData = [
      {
        title: "Alice's Wedding Ceremony",
        description: "The grand wedding celebration of Alice and Hank.",
        type: "Wedding",
        startDateTime: now,
        endDateTime: futureDate,
        imageUrl: "https://example.com/wedding-banner.jpg",
        location: "Koteshwor, Kathmandu",
        organizer: aliceId,
        dressCode: "Formal",
        budget: 60000,
        rsvpDeadline: "2026-07-10",
        isPublic: false,
        status: "published",
        venue: "Grand Ballroom",
        venueBusinessid: grandPalaceBizId,
        venueId: grandBallroomVenueId,
        theme: "Royal White",
        attire: "Lehenga / Sherwani",
        side: "Bride",
        bride: "Alice Smith",
        groom: "Hank Miller",
        currencyId: ctx.currencyMap?.get("NPR") ?? null,
        contactInfo: { phone: "+977-9801234567", email: "alice@example.com", website: "https://alicewedding.com" },
        socialMedia: { facebook: "https://facebook.com/alicewedding", twitter: "https://twitter.com/alicewedding", instagram: "https://instagram.com/alicewedding" },
        capacity: 500,
      },
      {
        title: "Himalayan Tech Summit 2026",
        description: "Annual retreat and software development summit.",
        type: "Corporate",
        startDateTime: corporateDate,
        endDateTime: new Date(corporateDate.getTime() + 86400000 * 3),
        imageUrl: "https://example.com/corp-banner.jpg",
        location: "Budhanilkantha, Kathmandu",
        organizer: bobId,
        dressCode: "Business Casual",
        budget: 40000,
        rsvpDeadline: "2026-07-25",
        isPublic: true,
        status: "published",
        venue: "Mountain View Pavilion",
        venueBusinessid: himalayanResortBizId,
        venueId: resortVenueId,
        theme: "Minimalist Tech Blue",
        attire: "Suits / Blazers",
        side: "Host",
        currencyId: ctx.currencyMap?.get("USD") ?? null,
        contactInfo: { phone: "+977-9812345678", email: "info@himalayansummit.com", website: "https://himalayansummit.com" },
        socialMedia: { facebook: "https://facebook.com/himalayansummit", twitter: "https://twitter.com/himalayansummit", instagram: "https://instagram.com/himalayansummit" },
        capacity: 300,
      },
      {
        title: "Charlie's 30th Birthday Party",
        description: "An intimate birthday celebration with delicious food and acoustic music.",
        type: "Birthday",
        startDateTime: birthdayDate,
        endDateTime: new Date(birthdayDate.getTime() + 86400000),
        imageUrl: "https://example.com/birthday-banner.jpg",
        location: "Lalitpur Garden",
        organizer: charlieId,
        dressCode: "Casual",
        budget: 8000,
        rsvpDeadline: "2026-06-25",
        isPublic: false,
        status: "published",
        venue: "Resort Lawn Garden",
        venueBusinessid: null,
        venueId: null,
        theme: "Retro Pop 80s",
        attire: "Vibrant Casual",
        side: "Celebrant",
        currencyId: ctx.currencyMap?.get("NPR") ?? null,
        contactInfo: { phone: "+977-9823456789" },
        socialMedia: { instagram: "https://instagram.com/charliebday" },
        capacity: 80,
      },
      {
        title: "Emily's 25th Wedding Anniversary",
        description: "Celebrating 25 years of love and family.",
        type: "Anniversary",
        startDateTime: anniversaryDate,
        endDateTime: new Date(anniversaryDate.getTime() + 86400000),
        imageUrl: "https://example.com/anniversary-banner.jpg",
        location: "Koteshwor, Kathmandu",
        organizer: emilyId,
        dressCode: "Cocktail Attire",
        budget: 15000,
        rsvpDeadline: "2026-08-01",
        isPublic: false,
        status: "draft",
        venue: "Grand Ballroom",
        venueBusinessid: grandPalaceBizId,
        venueId: grandBallroomVenueId,
        theme: "Silver Jubilation",
        attire: "Gowns and Tuxedos",
        side: "Couple",
        currencyId: ctx.currencyMap?.get("NPR") ?? null,
        contactInfo: { phone: "+977-9834567890", email: "emily@example.com" },
        socialMedia: { facebook: "https://facebook.com/emilyanniversary" },
        capacity: 200,
      },
      {
        title: "Introductory Agile Seminar",
        description: "Learn agile development principles and sprints.",
        type: "Seminar",
        startDateTime: now,
        endDateTime: new Date(now.getTime() + 7200000),
        imageUrl: "https://example.com/seminar-banner.jpg",
        location: "Online",
        organizer: davidId,
        dressCode: "Casual",
        budget: 2000,
        rsvpDeadline: "2026-06-20",
        isPublic: true,
        status: "published",
        venue: "Virtual Meeting Room",
        venueBusinessid: null,
        venueId: null,
        theme: "EduTech",
        attire: "Casual",
        side: "Host",
        currencyId: ctx.currencyMap?.get("USD") ?? null,
        contactInfo: { email: "seminar@agilelearn.com", website: "https://agilelearn.com" },
        socialMedia: { twitter: "https://twitter.com/agilelearn" },
        capacity: 100,
      },
      {
        title: "Sophia & Rajesh Engagement Ceremony",
        description: "A beautiful ring ceremony uniting two families with traditional rituals and modern celebrations.",
        type: "Engagement",
        startDateTime: engagementDate,
        endDateTime: new Date(engagementDate.getTime() + 86400000),
        imageUrl: "https://example.com/engagement-banner.jpg",
        location: "Lakeside, Pokhara",
        organizer: sophiaId,
        dressCode: "Traditional",
        budget: 35000,
        rsvpDeadline: "2026-07-05",
        isPublic: false,
        status: "published",
        venue: "Lakeside Grand Hall",
        venueBusinessid: lakesideBanquetBizId,
        venueId: lakesideVenueId,
        theme: "Romantic Rose Gold",
        attire: "Saree / Kurta",
        side: "Bride",
        bride: "Sophia Patel",
        groom: "Rajesh Sharma",
        currencyId: ctx.currencyMap?.get("NPR") ?? null,
        contactInfo: { phone: "+977-9845678901", email: "sophia@example.com" },
        socialMedia: { facebook: "https://facebook.com/sophiarajesh", instagram: "https://instagram.com/sophiarajesh" },
        capacity: 250,
      },
      {
        title: "Priya's Baby Shower Celebration",
        description: "Joyful baby shower with pastel decorations, games, and a delightful brunch for the mom-to-be.",
        type: "Baby Shower",
        startDateTime: babyShowerDate,
        endDateTime: new Date(babyShowerDate.getTime() + 14400000),
        imageUrl: "https://example.com/babyshower-banner.jpg",
        location: "Jhamsikhel, Lalitpur",
        organizer: priyaId,
        dressCode: "Casual Chic",
        budget: 12000,
        rsvpDeadline: "2026-06-28",
        isPublic: false,
        status: "published",
        venue: "Garden Terrace",
        venueBusinessid: null,
        venueId: null,
        theme: "Pastel Teddy Bear",
        attire: "Pastel Casual",
        side: "Host",
        currencyId: ctx.currencyMap?.get("NPR") ?? null,
        contactInfo: { phone: "+977-9856789012" },
        socialMedia: { instagram: "https://instagram.com/priyababyshower" },
        capacity: 60,
      },
      {
        title: "Annual Charity Gala Night",
        description: "A prestigious fundraising gala dinner supporting children's education across rural Nepal.",
        type: "Social",
        startDateTime: charityGalaDate,
        endDateTime: new Date(charityGalaDate.getTime() + 86400000),
        imageUrl: "https://example.com/charity-banner.jpg",
        location: "Budhanilkantha, Kathmandu",
        organizer: priyaId,
        dressCode: "Black Tie",
        budget: 50000,
        rsvpDeadline: "2026-08-10",
        isPublic: true,
        status: "published",
        venue: "Mountain View Pavilion",
        venueBusinessid: himalayanResortBizId,
        venueId: resortVenueId,
        theme: "Golden Elegance",
        attire: "Black Tie / Evening Gowns",
        side: "Host",
        currencyId: ctx.currencyMap?.get("NPR") ?? null,
        contactInfo: { phone: "+977-9867890123", email: "gala@charitynepal.org", website: "https://charitynepal.org" },
        socialMedia: { facebook: "https://facebook.com/charitygala", instagram: "https://instagram.com/charitygala" },
        capacity: 400,
      },
      {
        title: "Rajesh's Farewell Party",
        description: "Bidding farewell to our dear colleague Rajesh who is moving abroad. An evening of memories and laughter!",
        type: "Farewell",
        startDateTime: farewellDate,
        endDateTime: new Date(farewellDate.getTime() + 21600000),
        imageUrl: "https://example.com/farewell-banner.jpg",
        location: "Thamel, Kathmandu",
        organizer: davidId,
        dressCode: "Smart Casual",
        budget: 10000,
        rsvpDeadline: "2026-06-18",
        isPublic: false,
        status: "published",
        venue: "Rooftop Lounge",
        venueBusinessid: null,
        venueId: null,
        theme: "Bon Voyage Travel",
        attire: "Smart Casual",
        side: "Host",
        currencyId: ctx.currencyMap?.get("NPR") ?? null,
        contactInfo: { phone: "+977-9878901234" },
        socialMedia: { facebook: "https://facebook.com/rajeshfarewell" },
        capacity: 120,
      },
      {
        title: "New Year's Eve Grand Bash 2027",
        description: "Ring in the new year with live music, gourmet dinner, fireworks, and endless dancing!",
        type: "New Year Party",
        startDateTime: newYearDate,
        endDateTime: new Date(newYearDate.getTime() + 21600000),
        imageUrl: "https://example.com/newyear-banner.jpg",
        location: "Lakeside, Pokhara",
        organizer: michaelId,
        dressCode: "Glamorous",
        budget: 55000,
        rsvpDeadline: "2026-12-25",
        isPublic: true,
        status: "draft",
        venue: "Lakeside Grand Hall",
        venueBusinessid: lakesideBanquetBizId,
        venueId: lakesideVenueId,
        theme: "Midnight Sparkle",
        attire: "Cocktail / Sequins",
        side: "Host",
        currencyId: ctx.currencyMap?.get("NPR") ?? null,
        contactInfo: { phone: "+977-9889012345", email: "party@newyeareve.com", website: "https://newyeareve.com" },
        socialMedia: { facebook: "https://facebook.com/newyearbash", twitter: "https://twitter.com/newyearbash", instagram: "https://instagram.com/newyearbash" },
        capacity: 600,
      },
    ];

    const insertedEvents = await db.insert(event).values(eventsData).returning({ id: event.id, title: event.title });
    const weddingEventId = insertedEvents[0]!.id;
    const corpEventId = insertedEvents[1]!.id;
    const birthdayEventId = insertedEvents[2]!.id;
    const anniversaryEventId = insertedEvents[3]!.id;
    const seminarEventId = insertedEvents[4]!.id;
    const engagementEventId = insertedEvents[5]!.id;
    const babyShowerEventId = insertedEvents[6]!.id;
    const charityGalaEventId = insertedEvents[7]!.id;
    const farewellEventId = insertedEvents[8]!.id;
    const newYearEventId = insertedEvents[9]!.id;

    ctx.weddingEventId = weddingEventId;
    ctx.corpEventId = corpEventId;
    ctx.birthdayEventId = birthdayEventId;
    ctx.anniversaryEventId = anniversaryEventId;
    ctx.seminarEventId = seminarEventId;
    ctx.engagementEventId = engagementEventId;
    ctx.babyShowerEventId = babyShowerEventId;
    ctx.charityGalaEventId = charityGalaEventId;
    ctx.farewellEventId = farewellEventId;
    ctx.newYearEventId = newYearEventId;
    logger.info(`✅ Seeded ${insertedEvents.length} events`);

}
