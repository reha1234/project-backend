import express from "express";
import prisma from "../prisma";
import { transferPoints } from "../controller/transferController";

const router = express.Router();

router.get("/users", async (req, res, next) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (err) {
    next(err);
  }
});

router.post("/users", async (req, res, next) => {
  try {
    const { email, name, points } = req.body;
    const user = await prisma.user.create({ data: { email, name, points } });
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
});

router.post("/transfer-points", transferPoints);

export default router;
