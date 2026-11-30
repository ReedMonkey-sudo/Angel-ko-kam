import users from "./schema";

export type UserColumn = Omit<typeof users.$inferSelect, "password">;

class Resource {
  static toJson(user: UserColumn): UserColumn {
    return {
      id: user.id,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  static collection(users: UserColumn[]) {
    return users.map(Resource.toJson);
  }
}

export default Resource;