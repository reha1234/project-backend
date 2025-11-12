import express from "express";
import dotenv from "dotenv";
import path from "path";
import { createCorsMiddleware } from "./middleware/corstConfig";
import { createRateLimiter } from "./middleware/rateLimiter";
import { createMulter } from "./middleware/multerConfig";
import { uploadProfileHandler } from "./routes/upload";

dotenv.config();

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 4000;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN;
const UPLOAD_DIR = process.env.UPLOAD_DIR || "./uploads";
const MAX_FILE_SIZE = process.env.MAX_FILE_SIZE_BYTES
  ? parseInt(process.env.MAX_FILE_SIZE_BYTES)
  : 2 * 1024 * 1024;

const app = express();
app.use(express.json());
app.use(createCorsMiddleware(ALLOWED_ORIGIN));
app.use(createRateLimiter);
app.use("/uploads", express.static(path.resolve(UPLOAD_DIR)));

const upload = createMulter(UPLOAD_DIR, MAX_FILE_SIZE);

// pasang route upload dengan multer
app.post(
  "/upload-profile-picture",
  upload.single("file"),
  uploadProfileHandler
);

app.get("/", (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
