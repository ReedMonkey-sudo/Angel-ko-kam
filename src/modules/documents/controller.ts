import { randomBytes } from "crypto";
import type { IAuthRequest } from "@/routes/index";
import { throwErrorOnValidation } from "@/utils/error";
import {
  uploadBufferToCloudinary,
} from "@/utils/cloudinary";
import { processAndUploadToCloudinary } from "@/utils/processAndUploadToCloudinary";
import Service from "./service";

const getPositiveId = (value: string, label: string) => {
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id < 1) {
    throwErrorOnValidation(`Invalid ${label}`);
  }
  return id;
};

const matchesFileType = (buffer: Buffer, mimetype: string) => {
  if (mimetype === "application/pdf") {
    return buffer.subarray(0, 5).toString("ascii") === "%PDF-";
  }
  if (mimetype === "image/jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimetype === "image/png") {
    return buffer.subarray(0, 8).equals(
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    );
  }
  if (mimetype === "image/webp") {
    return (
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  return false;
};

const upload = async (req: IAuthRequest) => {
  const studentId = getPositiveId(req.params.studentId, "student id");
  const uploadedBy = req.user?.id;
  const file = req.file;
  if (!uploadedBy) return throwErrorOnValidation("User not authenticated");
  if (!file || file.size === 0) {
    return throwErrorOnValidation("Document file is required");
  }

  const isPdf = file.mimetype === "application/pdf";
  const isImage = file.mimetype.startsWith("image/");
  if (!isPdf && !isImage) {
    return throwErrorOnValidation("Only PDF and image files are supported");
  }
  if (!matchesFileType(file.buffer, file.mimetype)) {
    return throwErrorOnValidation("File content does not match its file type");
  }

  const metadata = Service.validateCreateMetadata(req.body);
  await Service.assertStudentExists(studentId);

  const folder = `student-documents/${studentId}`;
  const publicId = `document-${uploadedBy}-${Date.now()}-${randomBytes(6).toString("hex")}`;
  const result = isImage
    ? await processAndUploadToCloudinary({
        buffer: file.buffer,
        mimetype: file.mimetype,
        folder,
        publicId,
        maxWidth: 2400,
        maxHeight: 2400,
        quality: 90,
      })
    : await uploadBufferToCloudinary(
        file.buffer,
        folder,
        `${publicId}.pdf`,
        "auto",
      );

  return Service.create({
    studentId,
    uploadedBy,
    title: metadata.title || file.originalname.slice(0, 150),
    description: metadata.description ?? null,
    fileName: file.originalname.slice(0, 255),
    fileUrl: result.url,
    mimeType: file.mimetype,
    resourceType: result.url.includes("/raw/upload/") ? "raw" : "image",
    publicId: result.publicId,
  });
};

const listByStudent = async (req: IAuthRequest) =>
  Service.listByStudent(getPositiveId(req.params.studentId, "student id"));
const getById = async (req: IAuthRequest) =>
  Service.getById(getPositiveId(req.params.id, "document id"));
const update = async (req: IAuthRequest) =>
  Service.update(getPositiveId(req.params.id, "document id"), req.body);
const remove = async (req: IAuthRequest) =>
  Service.remove(getPositiveId(req.params.id, "document id"));

export default { upload, listByStudent, getById, update, remove };
