import jsChunks from "./schema";

const selectQuery = {
  id: jsChunks.id,
  fileId: jsChunks.file_id,
  projectId: jsChunks.project_id,
  chunkIndex: jsChunks.chunk_index,
  content: jsChunks.content,
  startLine: jsChunks.start_line,
  endLine: jsChunks.end_line,
  startColumn: jsChunks.start_column,
  endColumn: jsChunks.end_column,
  chunkType: jsChunks.chunk_type,
  sourceFile: jsChunks.source_file,
  createdAt: jsChunks.created_at,
  updatedAt: jsChunks.updated_at,
};

export default { selectQuery };
