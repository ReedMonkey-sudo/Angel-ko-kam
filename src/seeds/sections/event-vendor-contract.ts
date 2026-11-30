import db from "@/config/db/index";
import logger from "@/config/logger";
import { eventVendorcontract } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedEventVendorContracts(ctx: SeedContext): Promise<void> {
    const weddingVenueEvId = ctx.weddingVenueEvId!;
    const weddingCaterEvId = ctx.weddingCaterEvId!;
    const corpVenueEvId = ctx.corpVenueEvId!;
    const weddingDjEvId = ctx.weddingDjEvId!;
    const engVenueEvId = ctx.engVenueEvId!;
    const galaVenueEvId = ctx.galaVenueEvId!;
    const weddingAvEvId = ctx.weddingAvEvId!;
    // 29. Seed Event Vendor Contracts
    logger.info("📜 Seeding event vendor contracts...");
    await db.insert(eventVendorcontract).values([
      {
        status: "signed",
        eventVendorId: weddingVenueEvId,
        contractDate: "2026-06-19",
        documentUrl: "https://example.com/contracts/ballroom-wedding-venue.pdf",
        signedByorganizer: true,
        signedByVendor: true,
        termsAndconditions: "1. 50% advance non-refundable.\n2. Sound limit 90dB after 10PM.",
        returnPolicy: "No cancellations within 7 days of event date.",
      },
      {
        status: "signed",
        eventVendorId: weddingCaterEvId,
        contractDate: "2026-06-20",
        documentUrl: "https://example.com/contracts/wedding-catering.pdf",
        signedByorganizer: true,
        signedByVendor: true,
        termsAndconditions: "1. 30% plate quantity variance permitted.\n2. Full menu listing attached.",
        returnPolicy: "Loss of deposit for cancellation.",
      },
      {
        status: "signed",
        eventVendorId: corpVenueEvId,
        contractDate: "2026-06-22",
        documentUrl: "https://example.com/contracts/corp-resort.pdf",
        signedByorganizer: true,
        signedByVendor: true,
        termsAndconditions: "1. Corporate tax exclusions applied.\n2. Seminar layout specs approved.",
        returnPolicy: "Partial refund option up to 30 days prior.",
      },
      {
        status: "signed",
        eventVendorId: weddingDjEvId,
        contractDate: "2026-06-23",
        documentUrl: "https://example.com/contracts/wedding-dj.pdf",
        signedByorganizer: true,
        signedByVendor: true,
        termsAndconditions: "1. DJ setup by 4PM, event starts 6PM.\n2. Extra hour billed at overtime rate.",
        returnPolicy: "Full refund if cancelled 14 days prior.",
      },
      {
        status: "signed",
        eventVendorId: engVenueEvId,
        contractDate: "2026-06-28",
        documentUrl: "https://example.com/contracts/engagement-venue.pdf",
        signedByorganizer: true,
        signedByVendor: true,
        termsAndconditions: "1. Venue includes mandap and basic lighting.\n2. Setup day before at no extra cost.",
        returnPolicy: "50% refundable if cancelled 21 days prior.",
      },
      {
        status: "signed",
        eventVendorId: galaVenueEvId,
        contractDate: "2026-07-10",
        documentUrl: "https://example.com/contracts/charity-gala-resort.pdf",
        signedByorganizer: true,
        signedByVendor: true,
        termsAndconditions: "1. Full resort access from 2PM to midnight.\n2. Charity tax exemption letter provided.",
        returnPolicy: "Non-refundable deposit. Balance refundable 15 days prior.",
      },
      {
        status: "pending",
        eventVendorId: weddingAvEvId,
        contractDate: "2026-06-25",
        documentUrl: "https://example.com/contracts/wedding-av-pending.pdf",
        signedByorganizer: false,
        signedByVendor: false,
        termsAndconditions: "1. Pending final AV equipment list confirmation.\n2. Setup and teardown crew included.",
        returnPolicy: "TBD upon contract finalization.",
      },
    ]);
    logger.info("✅ Event vendor contracts added");

}
