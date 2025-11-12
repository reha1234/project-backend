import type { Request, Response } from "express";
import { prisma } from "../connection/client";

export const uploadProductImage = async (req: Request, res: Response) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const { name } = req.body;

    const product = await prisma.product.create({
      data: {
        name,
        image: req.file.filename,
      },
    });

    res.json({ message: "Product uploaded successfully", product });
  } catch (error: unknown) {
    // Type narrowing
    if (error instanceof Error) {
      res.status(500).json({ error: error.message });
    } else {
      res.status(500).json({ error: "Unknown error occurred" });
    }
  }
};
