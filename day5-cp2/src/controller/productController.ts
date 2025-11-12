import { Response } from "express";
import { prisma } from "../connection/client";
import { RequestWithUser } from "../types/requestWithUser";

export const addProduct = async (req: RequestWithUser, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const { name, price } = req.body;

    if (!name || name.length < 3)
      return res.status(400).json({ message: "Name must be at least 3 chars" });
    if (price < 0)
      return res.status(400).json({ message: "Price cannot be negative" });

    const product = await prisma.product.create({
      data: {
        name,
        price,
        supplierId: req.user.id,
      },
    });

    res.status(201).json({ message: "Product created", product });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const getProducts = async (req: RequestWithUser, res: Response) => {
  try {
    const products = await prisma.product.findMany({
      include: { supplier: true },
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const updateProduct = async (req: RequestWithUser, res: Response) => {
  try {
    const { id } = req.params;
    const { name, price } = req.body;

    const product = await prisma.product.findUnique({
      where: { id: Number(id) },
    });
    if (!product) return res.status(404).json({ message: "Product not found" });

    // hanya supplier pemilik produk yang bisa ubah
    if (product.supplierId !== req.user?.id)
      return res.status(403).json({ message: "Not your product" });

    const updated = await prisma.product.update({
      where: { id: Number(id) },
      data: { name, price },
    });

    res.json({ message: "Product updated", updated });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
