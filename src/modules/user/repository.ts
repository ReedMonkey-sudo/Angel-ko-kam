import users from "./schema";

const selectQuery = {
  id: users.id,
  email: users.email,
  createdAt: users.createdAt,
  updatedAt: users.updatedAt,
};

export default { selectQuery };