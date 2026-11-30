import { sql } from "drizzle-orm";
import db from "@/config/db/index";
import logger from "@/config/logger";

export async function clearDatabase() {
  logger.info("🗑️ Checking database tables to clean...");

    const tablesToTruncate = [
    "marketplace_listing_image",
    "marketplace_listing",
    "picture_puzzle_scan",
    "picture_puzzle_player",
    "picture_puzzle_piece",
    "picture_puzzle",
    "player_found_words",
    "player_games",
    "game_word",
    "word_puzzle",
    "job_applications",
    "jobs",
    "admins",
    "assigned_todo",
    "assigned_vehicle",
    "budget_category",
    "businesses",
    "category",
    "catering",
    "currency",
    "event",
    "cities",
    "countries",
    "event_room",
    "event_package",
    "event_package_item",
    "event_vendor_contract",
    "user_event",
    "event_vendor_contact",
    "expense",
    "families",
    "favourites",
    "gallery",
    "general_category",
    "gift",
    "gift_assignment",
    "gift_category",
    "guest_category",
    "invitation",
    "menu",
    "package_item",
    "payment",
    "review",
    "room",
    "rsvp",
    "tags",
    "todos",
    "user",
    "event_vehicle",
    "vendor_category",
    "vendor_package",
    "vendor_services_table",
    "vendor_venues_table",
    "performance",
    "performer",
    "community_post_vote",
    "community_comment_vote",
    "community_comment",
    "community_post",
    "community_room",
    "event_points_ledger",
    "quiz_answer",
    "quiz_participant",
    "quiz_question",
    "event_quiz",
    "event_tagline_comment_vote",
    "event_tagline_comment",
    "event_tagline",
    "event_tambola_claim",
    "event_tambola_number",
    "event_tambola_player",
    "event_tambola"
  ];

  try {
    const existingTablesRes = await db.execute(sql`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);

    const existingTables = new Set(existingTablesRes.rows.map((row: any) => row.table_name));
    const tablesFound = tablesToTruncate.filter(t => existingTables.has(t));

    if (tablesFound.length > 0) {
      const quotedTables = tablesFound.map(t => `"${t}"`).join(", ");
      await db.execute(sql.raw(`TRUNCATE TABLE ${quotedTables} RESTART IDENTITY CASCADE;`));
      logger.info(`✅ Cleared existing tables: ${tablesFound.join(", ")}`);
    } else {
      logger.info("ℹ️ No tables found to clear.");
    }
  } catch (err: any) {
    logger.error("❌ Failed to clean database tables: %s", err);
    throw err;
  }
}
