import admins from "./schema";

type AdminColumn = typeof admins.$inferSelect;
type AdminPublicFields = Pick<
  AdminColumn,
  "id" | "email" | "info" | "createdAt" | "updatedAt"
>;

class Resource {
  static toJson(admin: AdminPublicFields) {
    const role =
      typeof admin.info === "object" &&
      admin.info !== null &&
      "role" in admin.info &&
      admin.info.role === "staff"
        ? "staff"
        : "admin";

    return {
      id: admin.id,
      email: admin.email,
      role,
      createdAt: admin.createdAt,
      updatedAt: admin.updatedAt,
    };
  }
}

export default Resource;
