import { Router } from "express";
import { authMiddleware } from "../middleware/authmiddleware";
import { roleMiddleware } from "../middleware/rolemiddleware";
import { getAllUsers } from "../controller/userController";

const router = Router();

router.get("/admin", authMiddleware, roleMiddleware(["admin"]), (req, res) => {
  res.json({ message: "Welcome admin!" });
});

router.get("/user", authMiddleware, (req, res) => {
  res.json({ message: "Welcome user!" });
});
router.get("/", authMiddleware, roleMiddleware(["admin"]), getAllUsers);

export default router;
