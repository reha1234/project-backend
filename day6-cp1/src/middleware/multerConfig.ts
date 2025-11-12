import multer from "multer";
import fs from "fs";
import path from "path";
import { makeFilename } from "../utils/fileName";

const allowedMimes = ["image/jpeg", "image/png", "image/webp"];

export function createMulter(uploadDir: string, maxFileSize: number) {
  // ensure upload dir exists
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const storage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadDir),
    filename: (_req, file, cb) => cb(null, makeFilename(file.originalname)),
  });

  const fileFilter = (
    _req: Express.Request,
    file: Express.Multer.File,
    cb: multer.FileFilterCallback
  ) => {
    if (allowedMimes.includes(file.mimetype)) return cb(null, true);
    cb(new Error("Invalid file type. Only JPEG, PNG, and WEBP are allowed."));
  };

  return multer({
    storage,
    limits: { fileSize: maxFileSize },
    fileFilter,
  });
}
