import { Router } from "express";
import { authMiddleware } from "../middleware/authmiddleware";
import { roleMiddleware } from "../middleware/rolemiddleware";

const router = Router();

router.get("/admin", authMiddleware, roleMiddleware(["admin"]), (req, res) => {
  res.json({ message: "Welcome admin!" });
});

router.get("/user", authMiddleware, (req, res) => {
  res.json({ message: "Welcome user!" });
});

export default router;
