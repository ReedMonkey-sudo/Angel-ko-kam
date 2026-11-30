import { throwErrorOnValidation, throwNotFoundError } from "@/utils/error";
import { cloudinary } from "@/utils/cloudinary";
import StudentModel from "@/modules/user/model";
import DocumentModel from "./model";
import Resource from "./resource";
import {
  createDocumentValidationSchema,
  updateDocumentValidationSchema,
} from "./validators";
import type { DocumentColumn } from "./resource";

type NewDocument = Omit<
  Pick<
    DocumentColumn,
    | "studentId"
    | "uploadedBy"
    | "title"
    | "description"
    | "fileName"
    | "fileUrl"
    | "mimeType"
    | "resourceType"
    | "publicId"
  >,
  "studentId"
> & { studentId: number };

const validateCreateMetadata = (input: unknown) => {
  const parsed = createDocumentValidationSchema.safeParse(input ?? {});
  if (!parsed.success) return throwErrorOnValidation(parsed.error);
  return parsed.data;
};

const assertStudentExists = async (studentId: number) => {
  if (!(await StudentModel.find({ id: studentId }))) {
    throwNotFoundError("Student");
  }
};

const create = async (input: NewDocument) => {
  await assertStudentExists(input.studentId);
  const document = await DocumentModel.create(input);
  if (!document) throw new Error("Failed to save student document");
  return Resource.toJson(document);
};

const listByStudent = async (studentId: number) => {
  await assertStudentExists(studentId);
  const documents = await DocumentModel.findByStudent(studentId);
  return Resource.collection(documents);
};

const getById = async (id: number) => {
  const document = await DocumentModel.findById(id);
  if (!document) throwNotFoundError("Student document");
  return Resource.toJson(document);
};

const update = async (id: number, input: unknown) => {
  const parsed = updateDocumentValidationSchema.safeParse(input);
  if (!parsed.success) return throwErrorOnValidation(parsed.error);

  const existing = await DocumentModel.findById(id);
  if (!existing) throwNotFoundError("Student document");
  const document = await DocumentModel.update(id, parsed.data);
  if (!document) throwNotFoundError("Student document");
  return Resource.toJson(document);
};

const deleteCloudinaryFile = async (document: DocumentColumn) =>
  new Promise<void>((resolve, reject) => {
    const resourceType = document.resourceType === "raw" ? "raw" : "image";
    cloudinary.uploader.destroy(
      document.publicId,
      { resource_type: resourceType },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }
        if (result?.result !== "ok" && result?.result !== "not found") {
          reject(new Error("Failed to delete document from cloud storage"));
          return;
        }
        resolve();
      },
    );
  });

const remove = async (id: number) => {
  const document = await DocumentModel.findById(id);
  if (!document) throwNotFoundError("Student document");
  await deleteCloudinaryFile(document);
  const deleted = await DocumentModel.destroy(id);
  if (!deleted) throwNotFoundError("Student document");
  return { message: "Student document deleted successfully" };
};

export default {
  assertStudentExists,
  validateCreateMetadata,
  create,
  listByStudent,
  getById,
  update,
  remove,
};
