import db from "@/config/db/index";
import logger from "@/config/logger";
import { countrySchema, citySchema } from "@/modules/locations/schema";

export async function seedLocations(): Promise<void> {
  logger.info("📍 Seeding countries and cities...");

  const countriesData = [
    { name: "Nepal", code: "NP", phoneCode: "977", isDefault: true, isActive: true },
    { name: "India", code: "IN", phoneCode: "91", isDefault: false, isActive: true },
    { name: "United States", code: "US", phoneCode: "1", isDefault: false, isActive: true },
    { name: "United Kingdom", code: "GB", phoneCode: "44", isDefault: false, isActive: true },
    { name: "Australia", code: "AU", phoneCode: "61", isDefault: false, isActive: true },
  ];

  const insertedCountries = await db
    .insert(countrySchema)
    .values(countriesData)
    .onConflictDoNothing()
    .returning({ id: countrySchema.id, name: countrySchema.name });

  logger.info(`✅ Seeded ${insertedCountries.length} countries`);

  // Find Nepal's ID
  const nepal = insertedCountries.find((c) => c.name === "Nepal") ||
    (await db.select().from(countrySchema).where(countrySchema.name.getSQL() as any).limit(1))[0];

  const nepalId = nepal?.id || 1;

  const nepalCitiesData = [
    { name: "Kathmandu", countryId: nepalId, state: "Bagmati", isPopular: true, isActive: true },
    { name: "Lalitpur", countryId: nepalId, state: "Bagmati", isPopular: true, isActive: true },
    { name: "Bhaktapur", countryId: nepalId, state: "Bagmati", isPopular: true, isActive: true },
    { name: "Pokhara", countryId: nepalId, state: "Gandaki", isPopular: true, isActive: true },
    { name: "Chitwan (Bharatpur)", countryId: nepalId, state: "Bagmati", isPopular: true, isActive: true },
    { name: "Butwal", countryId: nepalId, state: "Lumbini", isPopular: true, isActive: true },
    { name: "Dharan", countryId: nepalId, state: "Koshi", isPopular: false, isActive: true },
    { name: "Biratnagar", countryId: nepalId, state: "Koshi", isPopular: false, isActive: true },
    { name: "Birgunj", countryId: nepalId, state: "Madhesh", isPopular: false, isActive: true },
    { name: "Nepalgunj", countryId: nepalId, state: "Lumbini", isPopular: false, isActive: true },
    { name: "Hetauda", countryId: nepalId, state: "Bagmati", isPopular: false, isActive: true },
    { name: "Janakpur", countryId: nepalId, state: "Madhesh", isPopular: false, isActive: true },
    { name: "Dhangadhi", countryId: nepalId, state: "Sudurpashchim", isPopular: false, isActive: true },
  ];

  const insertedCities = await db
    .insert(citySchema)
    .values(nepalCitiesData)
    .returning({ id: citySchema.id, name: citySchema.name });

  logger.info(`✅ Seeded ${insertedCities.length} cities`);
}
