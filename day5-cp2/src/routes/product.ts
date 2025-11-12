import { Router } from "express";
import { authenticate } from "../middleware/authMiddleware";
import { authorizeRole } from "../middleware/roleMiddleware";
import {
  addProduct,
  getProducts,
  updateProduct,
} from "../controller/productController";

const router = Router();

router.get("/", getProducts);
router.post("/add", authenticate, authorizeRole(["SUPPLIER"]), addProduct);
router.put("/:id", authenticate, authorizeRole(["SUPPLIER"]), updateProduct);

export default router;
