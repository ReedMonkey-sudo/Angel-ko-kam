import { pgTable } from "drizzle-orm/pg-core";
import { documentAttributes, tableName } from "./attributes";

const documents = pgTable(tableName, documentAttributes);

export default documents;
