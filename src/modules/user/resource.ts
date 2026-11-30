import users from "./schema";

export type UserColumn = Omit<typeof users.$inferSelect, "password">;

class Resource {
  static toJson(student: UserColumn): UserColumn {
    return student;
  }

  static collection(students: UserColumn[]) {
    return students.map(Resource.toJson);
  }
}

export default Resource;
