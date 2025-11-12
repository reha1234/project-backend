import { Router } from "express";
import { authenticate } from "../middleware/authMiddleware";
import { getProfile } from "../controller/userController";

const router = Router();

router.get("/profile", authenticate, getProfile);

export default router;
