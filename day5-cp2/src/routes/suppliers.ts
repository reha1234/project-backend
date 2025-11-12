import { Router } from "express";
import {
  registerSupplier,
  loginSupplier,
} from "../controller/supplierController";

const router = Router();

router.post("/register", registerSupplier);
router.post("/login", loginSupplier);

export default router;
