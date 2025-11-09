import { Router } from "express";
import { updateStockBatch } from "../controller/stockController";

const router = Router();

router.post("/suppliers/stock", updateStockBatch);

export default router;
