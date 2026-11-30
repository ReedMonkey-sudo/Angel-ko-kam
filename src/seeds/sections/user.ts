import db from "@/config/db/index";
import logger from "@/config/logger";
import { hashPassword } from "@/utils/hashPassword";
import { user } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedUsers(ctx: SeedContext): Promise<void> {
    // 2. Seed Users
    logger.info("👥 Seeding users (organizers, vendors, guests)...");
    const defaultPassword = await hashPassword("password123");

    const usersData = [
      // Organizers (10 users)
      { username: "alice_smith", email: "alice@example.com", password: defaultPassword, phone: "+977-9800000001", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "bob_johnson", email: "bob@example.com", password: defaultPassword, phone: "+977-9800000002", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },
      { username: "charlie_brown", email: "charlie@example.com", password: defaultPassword, phone: "+977-9800000003", accountStatus: true, isActivated: true, location: "Pokhara", country: "Nepal", city: "Pokhara" },
      { username: "david_wilson", email: "david@example.com", password: defaultPassword, phone: "+977-9800000013", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "emily_davis", email: "emily@example.com", password: defaultPassword, phone: "+977-9800000014", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },
      { username: "frank_miller", email: "frank_org@example.com", password: defaultPassword, phone: "+977-9800000015", accountStatus: true, isActivated: true, location: "Pokhara", country: "Nepal", city: "Pokhara" },
      { username: "sophia_patel", email: "sophia@example.com", password: defaultPassword, phone: "+977-9800000031", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "michael_chen", email: "michael@example.com", password: defaultPassword, phone: "+977-9800000032", accountStatus: true, isActivated: true, location: "Pokhara", country: "Nepal", city: "Pokhara" },
      { username: "priya_sharma", email: "priya@example.com", password: defaultPassword, phone: "+977-9800000033", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },
      { username: "rajesh_kumar", email: "rajesh@example.com", password: defaultPassword, phone: "+977-9800000034", accountStatus: true, isActivated: true, location: "Bhaktapur", country: "Nepal", city: "Bhaktapur" },

      // Vendors (12 users)
      { username: "eva_venue_owner", email: "eva@example.com", password: defaultPassword, phone: "+977-9800000004", accountStatus: true, isActivated: true, location: "Bhaktapur", country: "Nepal", city: "Bhaktapur" },
      { username: "george_resort_owner", email: "george@example.com", password: defaultPassword, phone: "+977-9800000016", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "frank_caterer", email: "frank@example.com", password: defaultPassword, phone: "+977-9800000005", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "kevin_caterer", email: "kevin@example.com", password: defaultPassword, phone: "+977-9800000017", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },
      { username: "grace_photographer", email: "grace@example.com", password: defaultPassword, phone: "+977-9800000006", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },
      { username: "hannah_photographer", email: "hannah@example.com", password: defaultPassword, phone: "+977-9800000018", accountStatus: true, isActivated: true, location: "Pokhara", country: "Nepal", city: "Pokhara" },
      { username: "ian_decorator", email: "ian@example.com", password: defaultPassword, phone: "+977-9800000019", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "lily_florist", email: "lily@example.com", password: defaultPassword, phone: "+977-9800000020", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },
      { username: "marco_dj", email: "marco@example.com", password: defaultPassword, phone: "+977-9800000035", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "sara_makeup", email: "sara@example.com", password: defaultPassword, phone: "+977-9800000036", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },
      { username: "tom_lighting", email: "tom@example.com", password: defaultPassword, phone: "+977-9800000037", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "nina_planner", email: "nina@example.com", password: defaultPassword, phone: "+977-9800000038", accountStatus: true, isActivated: true, location: "Pokhara", country: "Nepal", city: "Pokhara" },

      // Guests (16 users)
      { username: "hank_taylor", email: "hank@example.com", password: defaultPassword, phone: "+977-9800000007", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "ivy_thomas", email: "ivy@example.com", password: defaultPassword, phone: "+977-9800000008", accountStatus: true, isActivated: true, location: "Pokhara", country: "Nepal", city: "Pokhara" },
      { username: "jack_white", email: "jack@example.com", password: defaultPassword, phone: "+977-9800000009", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "nora_jones", email: "nora@example.com", password: defaultPassword, phone: "+977-9800000021", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },
      { username: "oliver_twist", email: "oliver@example.com", password: defaultPassword, phone: "+977-9800000022", accountStatus: true, isActivated: true, location: "Bhaktapur", country: "Nepal", city: "Bhaktapur" },
      { username: "penelope_cruz", email: "penelope@example.com", password: defaultPassword, phone: "+977-9800000023", accountStatus: true, isActivated: true, location: "Pokhara", country: "Nepal", city: "Pokhara" },
      { username: "quinn_harley", email: "quinn@example.com", password: defaultPassword, phone: "+977-9800000024", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "rachel_green", email: "rachel@example.com", password: defaultPassword, phone: "+977-9800000025", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },
      { username: "luna_morgan", email: "luna@example.com", password: defaultPassword, phone: "+977-9800000041", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "oscar_wilde", email: "oscar@example.com", password: defaultPassword, phone: "+977-9800000042", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },
      { username: "mia_anderson", email: "mia@example.com", password: defaultPassword, phone: "+977-9800000043", accountStatus: true, isActivated: true, location: "Pokhara", country: "Nepal", city: "Pokhara" },
      { username: "leo_garcia", email: "leo@example.com", password: defaultPassword, phone: "+977-9800000044", accountStatus: true, isActivated: true, location: "Bhaktapur", country: "Nepal", city: "Bhaktapur" },
      { username: "zara_khan", email: "zara@example.com", password: defaultPassword, phone: "+977-9800000045", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "ethan_hunt", email: "ethan@example.com", password: defaultPassword, phone: "+977-9800000046", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },
      { username: "chloe_bennett", email: "chloe@example.com", password: defaultPassword, phone: "+977-9800000047", accountStatus: true, isActivated: true, location: "Pokhara", country: "Nepal", city: "Pokhara" },
      { username: "ryan_cooper", email: "ryan@example.com", password: defaultPassword, phone: "+977-9800000048", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      // Additional Vendor Owners for all other categories
      { username: "lens_light_owner", email: "lenslight@example.com", password: defaultPassword, phone: "+977-9800000201", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "everafter_films_owner", email: "everafter@example.com", password: defaultPassword, phone: "+977-9800000202", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },
      { username: "pixel_stories_owner", email: "pixelstories@example.com", password: defaultPassword, phone: "+977-9800000203", accountStatus: true, isActivated: true, location: "Pokhara", country: "Nepal", city: "Pokhara" },

      { username: "glow_makeup_owner", email: "glowmakeup@example.com", password: defaultPassword, phone: "+977-9800000204", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "flawless_faces_owner", email: "flawlessfaces@example.com", password: defaultPassword, phone: "+977-9800000205", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },

      { username: "dream_weaver_owner", email: "dreamweaver@example.com", password: defaultPassword, phone: "+977-9800000206", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "perfect_day_owner", email: "perfectday@example.com", password: defaultPassword, phone: "+977-9800000207", accountStatus: true, isActivated: true, location: "Pokhara", country: "Nepal", city: "Pokhara" },

      { username: "aesthetic_decor_owner", email: "aestheticdecor@example.com", password: defaultPassword, phone: "+977-9800000208", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "event_aura_owner", email: "eventaura@example.com", password: defaultPassword, phone: "+977-9800000209", accountStatus: true, isActivated: true, location: "Bhaktapur", country: "Nepal", city: "Bhaktapur" },

      { username: "henna_haven_owner", email: "hennahaven@example.com", password: defaultPassword, phone: "+977-9800000210", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "mehendi_maya_owner", email: "mehendimaya@example.com", password: defaultPassword, phone: "+977-9800000211", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },

      { username: "dj_sonic_owner", email: "djsonic@example.com", password: defaultPassword, phone: "+977-9800000212", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "live_wire_owner", email: "livewire@example.com", password: defaultPassword, phone: "+977-9800000213", accountStatus: true, isActivated: true, location: "Pokhara", country: "Nepal", city: "Pokhara" },

      { username: "paper_pixels_owner", email: "paperpixels@example.com", password: defaultPassword, phone: "+977-9800000214", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "invite_co_owner", email: "inviteco@example.com", password: defaultPassword, phone: "+977-9800000215", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },

      { username: "gift_hamper_owner", email: "gifthamper@example.com", password: defaultPassword, phone: "+977-9800000216", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "custom_keepsakes_owner", email: "keepsakes@example.com", password: defaultPassword, phone: "+977-9800000217", accountStatus: true, isActivated: true, location: "Bhaktapur", country: "Nepal", city: "Bhaktapur" },

      { username: "saffron_spice_owner", email: "saffronspice@example.com", password: defaultPassword, phone: "+977-9800000218", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "royal_feast_owner", email: "royalfeast@example.com", password: defaultPassword, phone: "+977-9800000219", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },
      { username: "veggie_delight_owner", email: "veggiedelight@example.com", password: defaultPassword, phone: "+977-9800000220", accountStatus: true, isActivated: true, location: "Pokhara", country: "Nepal", city: "Pokhara" },

      { username: "bridal_trousseau_owner", email: "trousseau@example.com", password: defaultPassword, phone: "+977-9800000221", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "sherwani_house_owner", email: "sherwanihouse@example.com", password: defaultPassword, phone: "+977-9800000222", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },

      { username: "sparkle_jewelry_owner", email: "sparklejewelry@example.com", password: defaultPassword, phone: "+977-9800000223", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "jewel_box_owner", email: "jewelbox@example.com", password: defaultPassword, phone: "+977-9800000224", accountStatus: true, isActivated: true, location: "Patan", country: "Nepal", city: "Lalitpur" },

      { username: "city_ride_owner", email: "cityride@example.com", password: defaultPassword, phone: "+977-9800000225", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "luxury_wheels_owner", email: "luxurywheels@example.com", password: defaultPassword, phone: "+977-9800000226", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },

      { username: "himalayan_journeys_owner", email: "himalayanjourneys@example.com", password: defaultPassword, phone: "+977-9800000227", accountStatus: true, isActivated: true, location: "Pokhara", country: "Nepal", city: "Pokhara" },
      { username: "destination_travel_owner", email: "destinationtravel@example.com", password: defaultPassword, phone: "+977-9800000228", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },

      { username: "sacred_vows_owner", email: "sacredvows@example.com", password: defaultPassword, phone: "+977-9800000229", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "vedic_ceremony_owner", email: "vedicceremony@example.com", password: defaultPassword, phone: "+977-9800000230", accountStatus: true, isActivated: true, location: "Bhaktapur", country: "Nepal", city: "Bhaktapur" },

      { username: "serenity_spa_owner", email: "serenityspa@example.com", password: defaultPassword, phone: "+977-9800000231", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "grooming_lounge_owner", email: "groominglounge@example.com", password: defaultPassword, phone: "+977-9800000232", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },

      { username: "rapid_medics_owner", email: "rapidmedics@example.com", password: defaultPassword, phone: "+977-9800000233", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },

      { username: "secure_guard_owner", email: "secureguard@example.com", password: defaultPassword, phone: "+977-9800000234", accountStatus: true, isActivated: true, location: "Kathmandu", country: "Nepal", city: "Kathmandu" },
      { username: "elite_valet_owner", email: "elitevalet@example.com", password: defaultPassword, phone: "+977-9800000235", accountStatus: true, isActivated: true, location: "Lalitpur", country: "Nepal", city: "Lalitpur" },
    ];

    const insertedUsers = await db.insert(user).values(usersData).returning({ id: user.id, username: user.username });
    const userMap = new Map(insertedUsers.map(u => [u.username, u.id]));
    ctx.userMap = userMap;
    logger.info(`✅ Seeded ${insertedUsers.length} users`);

    // Organizer IDs
    const aliceId = userMap.get("alice_smith")!;
    const bobId = userMap.get("bob_johnson")!;
    const charlieId = userMap.get("charlie_brown")!;
    const davidId = userMap.get("david_wilson")!;
    const emilyId = userMap.get("emily_davis")!;
    const frankOrgId = userMap.get("frank_miller")!;
    const sophiaId = userMap.get("sophia_patel")!;
    const michaelId = userMap.get("michael_chen")!;
    const priyaId = userMap.get("priya_sharma")!;
    const rajeshId = userMap.get("rajesh_kumar")!;

    // Vendor IDs
    const evaId = userMap.get("eva_venue_owner")!;
    const georgeId = userMap.get("george_resort_owner")!;
    const frankId = userMap.get("frank_caterer")!;
    const kevinId = userMap.get("kevin_caterer")!;
    const graceId = userMap.get("grace_photographer")!;
    const hannahId = userMap.get("hannah_photographer")!;
    const ianId = userMap.get("ian_decorator")!;
    const lilyId = userMap.get("lily_florist")!;
    const marcoId = userMap.get("marco_dj")!;
    const saraId = userMap.get("sara_makeup")!;
    const tomId = userMap.get("tom_lighting")!;
    const ninaId = userMap.get("nina_planner")!;

    // Other Category Vendor IDs
    const lensLightOwnerId = userMap.get("lens_light_owner")!;
    const everafterFilmsOwnerId = userMap.get("everafter_films_owner")!;
    const pixelStoriesOwnerId = userMap.get("pixel_stories_owner")!;

    const glowMakeupOwnerId = userMap.get("glow_makeup_owner")!;
    const flawlessFacesOwnerId = userMap.get("flawless_faces_owner")!;

    const dreamWeaverOwnerId = userMap.get("dream_weaver_owner")!;
    const perfectDayOwnerId = userMap.get("perfect_day_owner")!;

    const aestheticDecorOwnerId = userMap.get("aesthetic_decor_owner")!;
    const eventAuraOwnerId = userMap.get("event_aura_owner")!;

    const hennaHavenOwnerId = userMap.get("henna_haven_owner")!;
    const mehendiMayaOwnerId = userMap.get("mehendi_maya_owner")!;

    const djSonicOwnerId = userMap.get("dj_sonic_owner")!;
    const liveWireOwnerId = userMap.get("live_wire_owner")!;

    const paperPixelsOwnerId = userMap.get("paper_pixels_owner")!;
    const inviteCoOwnerId = userMap.get("invite_co_owner")!;

    const giftHamperOwnerId = userMap.get("gift_hamper_owner")!;
    const customKeepsakesOwnerId = userMap.get("custom_keepsakes_owner")!;

    const saffronSpiceOwnerId = userMap.get("saffron_spice_owner")!;
    const royalFeastOwnerId = userMap.get("royal_feast_owner")!;
    const veggieDelightOwnerId = userMap.get("veggie_delight_owner")!;

    const bridalTrousseauOwnerId = userMap.get("bridal_trousseau_owner")!;
    const sherwaniHouseOwnerId = userMap.get("sherwani_house_owner")!;

    const sparkleJewelryOwnerId = userMap.get("sparkle_jewelry_owner")!;
    const jewelBoxOwnerId = userMap.get("jewel_box_owner")!;

    const cityRideOwnerId = userMap.get("city_ride_owner")!;
    const luxuryWheelsOwnerId = userMap.get("luxury_wheels_owner")!;

    const himalayanJourneysOwnerId = userMap.get("himalayan_journeys_owner")!;
    const destinationTravelOwnerId = userMap.get("destination_travel_owner")!;

    const sacredVowsOwnerId = userMap.get("sacred_vows_owner")!;
    const vedicCeremonyOwnerId = userMap.get("vedic_ceremony_owner")!;

    const serenitySpaOwnerId = userMap.get("serenity_spa_owner")!;
    const groomingLoungeOwnerId = userMap.get("grooming_lounge_owner")!;

    const rapidMedicsOwnerId = userMap.get("rapid_medics_owner")!;

    const secureGuardOwnerId = userMap.get("secure_guard_owner")!;
    const eliteValetOwnerId = userMap.get("elite_valet_owner")!;

    // Guest IDs
    const hankId = userMap.get("hank_taylor")!;
    const ivyId = userMap.get("ivy_thomas")!;
    const jackId = userMap.get("jack_white")!;
    const noraId = userMap.get("nora_jones")!;
    const oliverId = userMap.get("oliver_twist")!;
    const penelopeId = userMap.get("penelope_cruz")!;
    const quinnId = userMap.get("quinn_harley")!;
    const rachelId = userMap.get("rachel_green")!;
    const lunaId = userMap.get("luna_morgan")!;
    const oscarId = userMap.get("oscar_wilde")!;
    const miaId = userMap.get("mia_anderson")!;
    const leoId = userMap.get("leo_garcia")!;
    const zaraId = userMap.get("zara_khan")!;
    const ethanId = userMap.get("ethan_hunt")!;
    const chloeId = userMap.get("chloe_bennett")!;
    const ryanId = userMap.get("ryan_cooper")!;

}
