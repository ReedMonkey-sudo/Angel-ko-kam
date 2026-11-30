import admins from "./schema";

const selectQuery = {
  id: admins.id,
  email: admins.email,
  info: admins.info,
  createdAt: admins.createdAt,
  updatedAt: admins.updatedAt,
};

export default { selectQuery };
