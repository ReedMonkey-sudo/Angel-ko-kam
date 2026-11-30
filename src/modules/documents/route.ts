import path from "path";
import multer from "multer";
import Controller from "./controller";

const allowedTypes: Record<string, string[]> = {
  ".pdf": ["application/pdf"],
  ".jpg": ["image/jpeg"],
  ".jpeg": ["image/jpeg"],
  ".png": ["image/png"],
  ".webp": ["image/webp"],
};

const documentUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    if (!allowedTypes[extension]?.includes(file.mimetype)) {
      callback(new Error("Upload a PDF, JPG, PNG, or WEBP file"));
      return;
    }
    callback(null, true);
  },
});

const staffAccess = {
  authorization: true,
  authCheckType: ["staff"],
};

const routes = [
  {
    method: "get",
    controller: Controller.listByStudent,
    path: "documents/student/:studentId",
    ...staffAccess,
  },
  {
    method: "post",
    controller: Controller.upload,
    path: "documents/student/:studentId",
    ...staffAccess,
    validation: documentUpload.single("file"),
  },
  {
    method: "get",
    controller: Controller.getById,
    path: "documents/:id",
    ...staffAccess,
  },
  {
    method: "patch",
    controller: Controller.update,
    path: "documents/:id",
    ...staffAccess,
  },
  {
    method: "delete",
    controller: Controller.remove,
    path: "documents/:id",
    ...staffAccess,
  },
];

export default routes;
