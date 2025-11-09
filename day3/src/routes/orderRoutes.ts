import express from "express";
import { createOrder, getOrderSummary } from "../controllers/orderController";

const router = express.Router();

router.post("/", createOrder);
router.get("/summary", getOrderSummary);

export default router;
