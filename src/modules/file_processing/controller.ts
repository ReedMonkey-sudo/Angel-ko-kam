import type { IAuthRequest } from "@/routes/index";
import { throwErrorOnValidation } from "@/utils/error";
import Service from "./service";

const getId = (req: IAuthRequest) => {
  const id = Number(req.params.file_id);
  if (!Number.isSafeInteger(id) || id < 1) {
    throwErrorOnValidation("Invalid file id");
  }
  return id;
};

const process = async (req: IAuthRequest) => {
  const fileId = Number(req.body.file_id);
  if (!Number.isSafeInteger(fileId) || fileId < 1) {
    throwErrorOnValidation("Valid file_id is required");
  }
  const chunkSize = Number(req.body.chunk_size) || 5000;
  const overlap = Number(req.body.overlap) || 200;
  return Service.process(
    { file_id: fileId, chunk_size: chunkSize, overlap },
    req.user.id,
  );
};

const beautify = async (req: IAuthRequest) => {
  const code = req.body.code;
  if (typeof code !== "string" || !code.trim()) {
    throwErrorOnValidation("code is required");
  }
  return Service.beautify({ code });
};

const parse = async (req: IAuthRequest) => {
  const code = req.body.code;
  if (typeof code !== "string" || !code.trim()) {
    throwErrorOnValidation("code is required");
  }
  return Service.parse({ code });
};

const getChunks = async (req: IAuthRequest) =>
  Service.getChunks(getId(req), req.user.id);

const listChunks = async (req: IAuthRequest) =>
  Service.listChunks(req.query, req.user.id, req.query.file_id
    ? Number(req.query.file_id)
    : undefined);

export default {
  process,
  beautify,
  parse,
  getChunks,
  listChunks,
};
