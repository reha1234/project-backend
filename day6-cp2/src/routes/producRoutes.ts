import { Router } from "express";
import { uploadProductImage } from "../controller/productController";
import { upload } from "../utils/multerConfig";

const router = Router();

router.post("/upload-image", upload.single("image"), uploadProductImage);

export default router;
