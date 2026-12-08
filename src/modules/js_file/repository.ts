import jsFiles from "./schema";

const selectQuery = {
  id: jsFiles.id,
  projectId: jsFiles.project_id,
  scanId: jsFiles.scan_id,
  filename: jsFiles.filename,
  originalName: jsFiles.original_name,
  storagePath: jsFiles.storage_path,
  size: jsFiles.size,
  mimeType: jsFiles.mime_type,
  contentHash: jsFiles.content_hash,
  isBeautified: jsFiles.is_beautified,
  createdAt: jsFiles.created_at,
  updatedAt: jsFiles.updated_at,
};

export default { selectQuery };
