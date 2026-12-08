import projects from "./schema";

const selectQuery = {
  id: projects.id,
  name: projects.name,
  description: projects.description,
  targetType: projects.target_type,
  targetUrl: projects.target_url,
  ownerId: projects.owner_id,
  status: projects.status,
  createdAt: projects.created_at,
  updatedAt: projects.updated_at,
};

export default { selectQuery };
