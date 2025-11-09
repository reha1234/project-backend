import { Request, Response, NextFunction } from "express";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error("❌ Error:", err.message);

  if (err.message.includes("tidak ditemukan")) {
    return res.status(404).json({ error: err.message });
  }

  if (err.message.includes("Stok tidak boleh negatif")) {
    return res.status(400).json({ error: err.message });
  }

  res.status(500).json({ error: "Terjadi kesalahan pada server" });
};
