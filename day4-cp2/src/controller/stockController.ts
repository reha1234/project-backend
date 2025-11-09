import { PrismaClient } from "@prisma/client";
import { Request, Response, NextFunction } from "express";

const prisma = new PrismaClient();

interface StockUpdate {
  productId: number;
  supplierId: number;
  quantity: number;
}

export const updateStockBatch = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const updates: StockUpdate[] = req.body;

  try {
    await prisma.$transaction(async (tx) => {
      const batchQueries = updates.map(async (item) => {
        const stock = await tx.stock.findFirst({
          where: { productId: item.productId, supplierId: item.supplierId },
        });

        if (!stock)
          throw new Error(`Supplier ${item.supplierId} tidak ditemukan`);

        const newQty = stock.quantity + item.quantity;

        if (newQty < 0)
          throw new Error(
            `Stok tidak boleh negatif (Product ${item.productId})`
          );

        return tx.stock.update({
          where: { id: stock.id },
          data: { quantity: newQty },
        });
      });

      await Promise.all(batchQueries);
    });

    res.json({ message: "Batch stok berhasil diperbarui" });
  } catch (err) {
    next(err);
  }
};
