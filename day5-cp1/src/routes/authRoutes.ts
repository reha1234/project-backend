import { Router } from "express";
import {
  register,
  login,
  resetPasswordToken,
} from "../controller/authController";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/reset-token", resetPasswordToken);

export default router;
