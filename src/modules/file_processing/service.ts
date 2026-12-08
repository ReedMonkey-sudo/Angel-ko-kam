import { throwErrorOnValidation, throwNotFoundError } from "@/utils/error";
import prettier from "prettier";
import { parse as acornParse, type Node } from "acorn";
import fs from "fs";
import path from "path";
import JsChunkModel from "@/modules/js_chunk/model";
import JsFileModel from "@/modules/js_file/model";
import {
  processFileValidationSchema,
  beautifyValidationSchema,
  parseValidationSchema,
  paginationValidationSchema,
} from "./validators";

type JsFileColumn = {
  id: number;
  projectId: number;
  scanId: number | null;
  filename: string;
  originalName: string;
  storagePath: string;
  size: number;
  mimeType: string | null;
  contentHash: string | null;
  isBeautified: boolean;
  createdAt: Date | null;
  updatedAt: Date | null;
};

type ChunkColumn = {
  id: number;
  fileId: number;
  projectId: number;
  chunkIndex: number;
  content: string;
  startLine: number | null;
  endLine: number | null;
  startColumn: number | null;
  endColumn: number | null;
  chunkType: string;
  sourceFile: string;
  createdAt: Date | null;
  updatedAt: Date | null;
};

const toChunkJson = (chunk: ChunkColumn): ChunkColumn => ({
  id: chunk.id,
  fileId: chunk.fileId,
  projectId: chunk.projectId,
  chunkIndex: chunk.chunkIndex,
  content: chunk.content,
  startLine: chunk.startLine,
  endLine: chunk.endLine,
  startColumn: chunk.startColumn,
  endColumn: chunk.endColumn,
  chunkType: chunk.chunkType,
  sourceFile: chunk.sourceFile,
  createdAt: chunk.createdAt,
  updatedAt: chunk.updatedAt,
});

function getLineColumn(code: string, index: number): { line: number; column: number } {
  const before = code.slice(0, index);
  const lines = before.split("\n");
  return {
    line: lines.length,
    column: lines[lines.length - 1].length + 1,
  };
}

async function beautifyCode(code: string): Promise<string> {
  try {
    return await prettier.format(code, {
      parser: "babel",
      printWidth: 100,
      semi: true,
      singleQuote: false,
      trailingComma: "es5",
    });
  } catch {
    return code;
  }
}

function parseAst(code: string): any {
  try {
    return acornParse(code, {
      ecmaVersion: 2022,
      sourceType: "module",
      locations: true,
      onToken: () => {},
    });
  } catch (err: any) {
    throw new Error(`Failed to parse JavaScript: ${err.message}`);
  }
}

function smartChunk(
  code: string,
  fileId: number,
  projectId: number,
  sourceFile: string,
  chunkSize: number = 5000,
  overlap: number = 200,
): Array<{
  chunkIndex: number;
  content: string;
  startLine: number;
  endLine: number;
  startColumn: number;
  endColumn: number;
  chunkType: string;
}> {
  const chunks: Array<{
    chunkIndex: number;
    content: string;
    startLine: number;
    endLine: number;
    startColumn: number;
    endColumn: number;
    chunkType: string;
  }> = [];

  const lines = code.split("\n");
  let currentChunk = "";
  let currentStartLine = 1;
  let currentStartColumn = 1;
  let chunkIndex = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lineLength = line.length + 1; // +1 for newline

    if (currentChunk.length + lineLength > chunkSize && currentChunk.length > 0) {
      const endPos = currentChunk.length;
      const { line: endLine, column: endColumn } = getLineColumn(
        currentChunk,
        endPos,
      );

      chunks.push({
        chunkIndex,
        content: currentChunk,
        startLine: currentStartLine,
        endLine,
        startColumn: currentStartColumn,
        endColumn: endColumn,
        chunkType: "code",
      });

      chunkIndex++;
      const overlapText = currentChunk.slice(-overlap);
      currentChunk = overlapText + line + "\n";
      const overlapLines = overlapText.split("\n");
      currentStartLine = endLine - overlapLines.length + 1;
      currentStartColumn = 1;
    } else {
      if (currentChunk.length === 0) {
        currentStartLine = i + 1;
        currentStartColumn = 1;
      }
      currentChunk += line + "\n";
    }
  }

  if (currentChunk.trim().length > 0) {
    const { line: endLine, column: endColumn } = getLineColumn(
      currentChunk,
      currentChunk.length,
    );
    chunks.push({
      chunkIndex,
      content: currentChunk,
      startLine: currentStartLine,
      endLine,
      startColumn: currentStartColumn,
      endColumn: endColumn,
      chunkType: "code",
    });
  }

  return chunks;
}

const validateFileOwnership = async (
  fileId: number,
  ownerId: number,
): Promise<JsFileColumn> => {
  const file = await JsFileModel.find({ id: fileId });
  if (!file) throwNotFoundError("File");
  if ((file as any).projectId) {
    const ProjectModel = await import("@/modules/project/model");
    const project = await ProjectModel.default.find({ id: (file as any).projectId });
    if (!project || (project as any).ownerId !== ownerId) {
      throwErrorOnValidation("Access denied");
    }
  }
  return file as JsFileColumn;
};

const process = async (
  input: unknown,
  ownerId: number,
): Promise<{
  file: JsFileColumn;
  beautified: string;
  ast: any;
  chunks: ChunkColumn[];
}> => {
  const parsed = processFileValidationSchema.safeParse(input);
  if (!parsed.success) {
    throwErrorOnValidation(parsed.error);
  }

  const { file_id, chunk_size, overlap } = parsed.data!;

  const file = await validateFileOwnership(file_id, ownerId);

  if (!fs.existsSync((file as any).storagePath)) {
    throwNotFoundError("File content on disk");
  }

  const originalCode = fs.readFileSync((file as any).storagePath, "utf-8");

  // Beautify
  const beautified = await beautifyCode(originalCode);

  // Parse AST
  const ast = parseAst(beautified);

  // Delete existing chunks for this file
  await JsChunkModel.destroyByFileId(file_id);

  // Smart chunk the beautified code
  const chunkResults = smartChunk(
    beautified,
    file_id,
    (file as any).projectId,
    (file as any).originalName,
    chunk_size,
    overlap,
  );

  // Store chunks
  const chunkInserts = chunkResults.map((chunk) => ({
    file_id,
    project_id: (file as any).projectId,
    chunk_index: chunk.chunkIndex,
    content: chunk.content,
    start_line: chunk.startLine,
    end_line: chunk.endLine,
    start_column: chunk.startColumn,
    end_column: chunk.endColumn,
    chunk_type: chunk.chunkType,
    source_file: (file as any).originalName,
  }));

  const createdChunks = await JsChunkModel.createMany(chunkInserts);

  // Mark file as beautified
  await JsFileModel.update({ is_beautified: true }, file_id);

  return {
    file: file as JsFileColumn,
    beautified,
    ast,
    chunks: (createdChunks as ChunkColumn[]).map(toChunkJson),
  };
};

const beautify = async (input: unknown): Promise<{ beautified: string }> => {
  const parsed = beautifyValidationSchema.safeParse(input);
  if (!parsed.success) {
    throwErrorOnValidation(parsed.error);
  }

  const beautified = await beautifyCode(parsed.data!.code);
  return { beautified };
};

const parse = async (input: unknown): Promise<{ ast: any }> => {
  const parsed = parseValidationSchema.safeParse(input);
  if (!parsed.success) {
    throwErrorOnValidation(parsed.error);
  }

  const ast = parseAst(parsed.data!.code);
  return { ast };
};

const getChunks = async (
  fileId: number,
  ownerId: number,
): Promise<ChunkColumn[]> => {
  const file = await validateFileOwnership(fileId, ownerId);
  const chunks = await JsChunkModel.getByFileId(fileId);
  return (chunks as ChunkColumn[]).map(toChunkJson);
};

const listChunks = async (
  params: unknown,
  ownerId: number,
  file_id?: number | string,
): Promise<any> => {
  const parsed = paginationValidationSchema.safeParse(params ?? {});
  if (!parsed.success) throwErrorOnValidation(parsed.error);

  const targetFileId =
    file_id !== undefined ? Number(file_id) : undefined;
  if (targetFileId) {
    await validateFileOwnership(targetFileId, ownerId);
  }

  return JsChunkModel.findAllAndCount(
    parsed.data!.page,
    parsed.data!.limit,
    targetFileId,
  );
};

export { beautifyCode, parseAst, smartChunk, getLineColumn };

export default {
  process,
  beautify,
  parse,
  getChunks,
  listChunks,
};
