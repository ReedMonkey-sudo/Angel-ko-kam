import db from "@/config/db/index";
import logger from "@/config/logger";
import { job, jobApplication } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedJobs(ctx: SeedContext): Promise<void> {
  logger.info("💼 Seeding jobs and job applications...");

  const u = (username: string): number => {
    const id = ctx.userMap.get(username);
    if (!id) throw new Error(`seedJobs: missing user ${username}`);
    return id;
  };

  const aliceId = u("alice_smith");
  const bobId = u("bob_johnson");
  const frankCatererId = u("frank_caterer");
  const gracePhotographerId = u("grace_photographer");
  const hankTaylorId = u("hank_taylor");
  const oliverTwistId = u("oliver_twist");
  const jackWhiteId = u("jack_white");
  const saraMakeupId = u("sara_makeup");
  const marcoDjId = u("marco_dj");

  const usdId = ctx.currencyMap?.get("USD") ?? null;
  const nprId = ctx.currencyMap?.get("NPR") ?? null;

  const futureDeadline = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  // 1. Standalone Job 1 (Alice - Photographer, USD)
  const [photoJob] = await db
    .insert(job)
    .values({
      title: "Lead Wedding Photographer & Videographer",
      description:
        "Looking for a seasoned wedding photographer with expertise in traditional and candid shots. Must have own professional camera gear and lighting equipment.",
      category: "Photographers & Videographer",
      minExperienceYears: 3,
      vacancies: 2,
      budget: "800 - 1200",
      budgetId: usdId,
      currencyId: usdId,
      payType: "fixed",
      location: "Kathmandu, Nepal",
      status: "open",
      eventId: null,
      postedBy: aliceId,
      deadline: futureDeadline,
    })
    .returning({ id: job.id });

  // 2. Standalone Job 2 (Frank - Catering Staff, NPR)
  const [cateringJob] = await db
    .insert(job)
    .values({
      title: "Event Catering & Banqueting Assistants",
      description:
        "Need 5 energetic catering assistants for buffet setup, table service, and guest hospitality during peak wedding season events.",
      category: "Food & Catering",
      minExperienceYears: 1,
      vacancies: 5,
      budget: "45",
      budgetId: nprId,
      currencyId: nprId,
      payType: "per_day",
      location: "Lalitpur, Nepal",
      status: "open",
      eventId: null,
      postedBy: frankCatererId,
      deadline: futureDeadline,
    })
    .returning({ id: job.id });

  // 3. Event-linked Job 3 (Alice - Wedding Mehendi Artist, NPR)
  const [mehendiJob] = await db
    .insert(job)
    .values({
      title: "Bridal Mehendi Artist for Wedding Ceremony",
      description:
        "Seeking a skilled henna artist for the bridal party. Proficiency in intricate Rajasthani, Arabic, and Indo-Western patterns required.",
      category: "Mehendi Artist",
      minExperienceYears: 2,
      vacancies: 1,
      budget: "350",
      budgetId: nprId,
      currencyId: nprId,
      payType: "fixed",
      location: "Kathmandu, Nepal",
      status: "open",
      eventId: ctx.weddingEventId || null,
      postedBy: aliceId,
      deadline: futureDeadline,
    })
    .returning({ id: job.id });

  // 4. Event-linked Job 4 (Bob - Sound Engineer, USD, Filled)
  const [soundJob] = await db
    .insert(job)
    .values({
      title: "Sound Engineer & Audio Technician",
      description:
        "Professional sound technician needed for corporate conference live audio mixing, wireless mic setup, and stream audio monitoring.",
      category: "Music & Entertainment",
      minExperienceYears: 4,
      vacancies: 1,
      budget: "500",
      budgetId: usdId,
      currencyId: usdId,
      payType: "fixed",
      location: "Pokhara, Nepal",
      status: "filled",
      eventId: ctx.corpEventId || null,
      postedBy: bobId,
      deadline: futureDeadline,
    })
    .returning({ id: job.id });

  logger.info("📄 Seeding job applications...");

  // Applications for Job 1 (Photographer)
  await db.insert(jobApplication).values([
    {
      jobId: photoJob.id,
      applicantId: gracePhotographerId,
      experienceYears: 5,
      coverLetter:
        "Hi Alice, I have covered over 50 weddings across Nepal and India. My gear includes Sony A7IV and prime lenses. Portfolio link attached.",
      portfolioUrl: "https://instagram.com/grace_captures",
      expectedPay: "900",
      status: "accepted",
      feedback: "Impressed with your candid portfolio! Accepted for the lead photographer role.",
    },
    {
      jobId: photoJob.id,
      applicantId: hankTaylorId,
      experienceYears: 4,
      coverLetter:
        "Experienced in candid wedding videography and drone cinematography. Looking forward to contributing to your event.",
      portfolioUrl: "https://youtube.com/@hank_visuals",
      expectedPay: "850",
      status: "pending",
      feedback: null,
    },
    {
      jobId: photoJob.id,
      applicantId: oliverTwistId,
      experienceYears: 0,
      coverLetter: "I recently purchased a DSLR camera and am enthusiastic to learn on the job.",
      portfolioUrl: null,
      expectedPay: "400",
      status: "rejected",
      feedback: "Thank you for applying. We currently require a minimum of 3 years of commercial wedding experience.",
    },
  ]);

  // Application for Job 2 (Catering Staff)
  await db.insert(jobApplication).values([
    {
      jobId: cateringJob.id,
      applicantId: jackWhiteId,
      experienceYears: 2,
      coverLetter:
        "Punctual, friendly, and experienced in formal banquet and buffet service from previous hotel work.",
      portfolioUrl: null,
      expectedPay: "45",
      status: "pending",
      feedback: null,
    },
  ]);

  // Application for Job 3 (Mehendi Artist)
  await db.insert(jobApplication).values([
    {
      jobId: mehendiJob.id,
      applicantId: saraMakeupId,
      experienceYears: 3,
      coverLetter:
        "Specialized in 100% natural organic henna paste with deep stain and intricate bridal designs.",
      portfolioUrl: "https://instagram.com/sara_henna_art",
      expectedPay: "350",
      status: "pending",
      feedback: null,
    },
  ]);

  // Application for Job 4 (Sound Engineer - Accepted)
  await db.insert(jobApplication).values([
    {
      jobId: soundJob.id,
      applicantId: marcoDjId,
      experienceYears: 6,
      coverLetter:
        "Live sound engineer with over 6 years of experience managing multi-channel digital audio mixers for corporate conventions.",
      portfolioUrl: "https://linkedin.com/in/marco_sound",
      expectedPay: "500",
      status: "accepted",
      feedback: "You're hired! Looking forward to working with you at the conference.",
    },
  ]);

  logger.info("✅ Successfully seeded jobs and job applications!");
}
