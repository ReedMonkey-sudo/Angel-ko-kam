import db from "@/config/db/index";
import logger from "@/config/logger";
import { currency } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedCurrencies(ctx: SeedContext): Promise<void> {
  logger.info("💰 Seeding currencies...");
  const currenciesData = [
    { name: "Nepalese Rupee", code: "NPR", symbol: "Rs.", isDefault: true },
    { name: "US Dollar", code: "USD", symbol: "$", isDefault: false },
    { name: "Indian Rupee", code: "INR", symbol: "₹", isDefault: false },
    { name: "Euro", code: "EUR", symbol: "€", isDefault: false },
    { name: "British Pound", code: "GBP", symbol: "£", isDefault: false },
    { name: "Australian Dollar", code: "AUD", symbol: "A$", isDefault: false },
    { name: "Canadian Dollar", code: "CAD", symbol: "C$", isDefault: false },
    { name: "Japanese Yen", code: "JPY", symbol: "¥", isDefault: false },
    { name: "UAE Dirham", code: "AED", symbol: "AED", isDefault: false },
    { name: "Singapore Dollar", code: "SGD", symbol: "S$", isDefault: false },
  ];

  const inserted = await db
    .insert(currency)
    .values(currenciesData)
    .returning({ id: currency.id, code: currency.code });

  ctx.currencyMap = new Map();
  for (const c of inserted) {
    ctx.currencyMap.set(c.code, c.id);
  }
  logger.info(`✅ Seeded ${inserted.length} currencies`);
}
