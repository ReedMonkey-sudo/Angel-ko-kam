import multer from "multer";
import path from "path";
import crypto from "crypto";
import fs from "fs";
import env from "./env";

export interface MulterFile {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  buffer: Buffer;
  size: number;
  path: string;
  destination: string;
  filename: string;
}

const UPLOAD_ROOT = env.UPLOAD_DIR || path.join(process.cwd(), "uploads");
const JS_FILES_DIR = path.join(UPLOAD_ROOT, "js_files");

if (!fs.existsSync(JS_FILES_DIR)) {
  fs.mkdirSync(JS_FILES_DIR, { recursive: true });
}

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const MAX_FILES = 10;
const ALLOWED_EXTENSIONS = [".js"];

const storage = (multer as any).diskStorage({
  destination: (_req: any, _file: any, cb: (error: Error | null, path: string) => void) => {
    cb(null, JS_FILES_DIR);
  },
  filename: (_req: any, file: any, cb: (error: Error | null, filename: string) => void) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const random = crypto.randomBytes(8).toString("hex");
    const safeName = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, "_");
    cb(null, `${safeName}_${Date.now()}_${random}${ext}`);
  },
});

const fileFilter = (
  _req: any,
  file: any,
  cb: (error: Error | null, acceptFile: boolean) => void,
) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (!ALLOWED_EXTENSIONS.includes(ext)) {
    cb(new Error("Only .js files are allowed"), false);
    return;
  }
  if (file.mimetype !== "application/javascript" && file.mimetype !== "text/javascript") {
    cb(new Error("Invalid JavaScript file type"), false);
    return;
  }
  cb(null, true);
};

export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
  },
});

export { JS_FILES_DIR, UPLOAD_ROOT, MAX_FILE_SIZE, MAX_FILES, ALLOWED_EXTENSIONS };
