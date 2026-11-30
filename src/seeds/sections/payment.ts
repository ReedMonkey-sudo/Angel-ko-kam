import db from "@/config/db/index";
import logger from "@/config/logger";
import { payment } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedPayments(ctx: SeedContext): Promise<void> {
    const venueWeddingExpenseId = ctx.venueWeddingExpenseId!;
    const caterWeddingExpenseId = ctx.caterWeddingExpenseId!;
    const decorWeddingExpenseId = ctx.decorWeddingExpenseId!;
    const resortCorpExpenseId = ctx.resortCorpExpenseId!;
    const engVenueExpenseId = ctx.engVenueExpenseId!;
    const engRingsExpenseId = ctx.engRingsExpenseId!;
    const engCaterExpenseId = ctx.engCaterExpenseId!;
    const engPhotoExpenseId = ctx.engPhotoExpenseId!;
    const babyCaterExpenseId = ctx.babyCaterExpenseId!;
    const babyDecorExpenseId = ctx.babyDecorExpenseId!;
    const galaVenueExpenseId = ctx.galaVenueExpenseId!;
    const galaEntExpenseId = ctx.galaEntExpenseId!;
    // 23. Seed Payments (15 payments)
    logger.info("💳 Seeding payments...");
    await db.insert(payment).values([
      // Wedding Payments
      {
        expenseId: venueWeddingExpenseId,
        name: "First deposit cash",
        amount: "5000.00",
        paidOn: "2026-06-19",
        mode: "cash",
        status: "cleared",
        notes: "Handed over to Eva at site visit.",
      },
      {
        expenseId: venueWeddingExpenseId,
        name: "Second deposit transfer",
        amount: "5000.00",
        paidOn: "2026-07-01",
        mode: "bank_transfer",
        status: "pending",
        notes: "Waiting bank ledger validation.",
      },
      {
        expenseId: caterWeddingExpenseId,
        name: "Catering UPI transfer",
        amount: "6000.00",
        paidOn: "2026-06-19",
        mode: "upi",
        status: "cleared",
        notes: "Transferred to Gourmet catering account.",
      },
      {
        expenseId: decorWeddingExpenseId,
        name: "Decor Advance payment",
        amount: "3000.00",
        paidOn: "2026-06-20",
        mode: "credit_card",
        status: "cleared",
        notes: "Stage design locked.",
      },
      // Corp Payments
      {
        expenseId: resortCorpExpenseId,
        name: "Resort booking bank wire",
        amount: "15000.00",
        paidOn: "2026-06-19",
        mode: "bank_transfer",
        status: "cleared",
        notes: "Transferred to resort business account.",
      },
      // Engagement Payments
      {
        expenseId: engVenueExpenseId,
        name: "Lakeside Hall Advance",
        amount: "4000.00",
        paidOn: "2026-06-25",
        mode: "bank_transfer",
        status: "cleared",
        notes: "First installment for venue.",
      },
      {
        expenseId: engRingsExpenseId,
        name: "Ring Purchase Full Payment",
        amount: "7500.00",
        paidOn: "2026-06-28",
        mode: "credit_card",
        status: "cleared",
        notes: "Paid at jewelry store with EMI option.",
      },
      {
        expenseId: engCaterExpenseId,
        name: "Catering Advance UPI",
        amount: "2500.00",
        paidOn: "2026-06-30",
        mode: "upi",
        status: "cleared",
        notes: "50% catering advance settled.",
      },
      {
        expenseId: engPhotoExpenseId,
        name: "Photography Booking Advance",
        amount: "1000.00",
        paidOn: "2026-07-01",
        mode: "bank_transfer",
        status: "pending",
        notes: "Advance for Grace's photo package.",
      },
      // Baby Shower Payments
      {
        expenseId: babyCaterExpenseId,
        name: "Brunch Catering Cash",
        amount: "1500.00",
        paidOn: "2026-06-20",
        mode: "cash",
        status: "cleared",
        notes: "Paid Kevin at menu tasting.",
      },
      {
        expenseId: babyDecorExpenseId,
        name: "Decor Advance Transfer",
        amount: "1000.00",
        paidOn: "2026-06-22",
        mode: "bank_transfer",
        status: "cleared",
        notes: "Creative Blooms advance.",
      },
      // Gala Payments
      {
        expenseId: galaVenueExpenseId,
        name: "Resort Gala Booking Wire",
        amount: "12000.00",
        paidOn: "2026-07-15",
        mode: "bank_transfer",
        status: "cleared",
        notes: "Initial deposit for resort.",
      },
      {
        expenseId: galaEntExpenseId,
        name: "Band & DJ Advance",
        amount: "3000.00",
        paidOn: "2026-07-18",
        mode: "upi",
        status: "cleared",
        notes: "Beats & Rhythms advance payment.",
      },
      {
        expenseId: galaVenueExpenseId,
        name: "Resort Gala Balance Payment",
        amount: "10000.00",
        paidOn: "2026-08-01",
        mode: "bank_transfer",
        status: "pending",
        notes: "Remaining resort balance.",
      },
      {
        expenseId: galaEntExpenseId,
        name: "Band & DJ Balance",
        amount: "3000.00",
        paidOn: "2026-08-05",
        mode: "cash",
        status: "pending",
        notes: "Balance payment on event day.",
      },
    ]);
    logger.info("✅ Payments seeded successfully");

}
