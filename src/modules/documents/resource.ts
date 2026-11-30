import documents from "./schema";

export type DocumentColumn = typeof documents.$inferSelect;

class Resource {
  static toJson(document: DocumentColumn) {
    return document;
  }

  static collection(items: DocumentColumn[]) {
    return items.map(Resource.toJson);
  }
}

export default Resource;
