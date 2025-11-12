import { Prisma, PrismaClient } from "@prisma/client";
import { Request, Response, NextFunction } from "express";
import prisma from "../prisma";
import { ApiError } from "../middlewares/erorHandler";

export const transferPoints = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { fromUserId, toUserId, amount } = req.body;

  try {
    if (!fromUserId || !toUserId || !amount) {
      throw new ApiError("Semua field wajib diisi", 400);
    }
    if (fromUserId === toUserId)
      throw new ApiError("User tidak boleh sama", 400);
    if (amount <= 0) throw new ApiError("Jumlah poin harus lebih dari 0", 400);

    const result = await prisma.$transaction(
      async (tx: Prisma.TransactionClient) => {
        const sender = await tx.user.findUnique({ where: { id: fromUserId } });
        const receiver = await tx.user.findUnique({ where: { id: toUserId } });

        if (!sender) throw new ApiError("User pengirim tidak ditemukan", 404);
        if (!receiver) throw new ApiError("User penerima tidak ditemukan", 404);
        if (sender.points < amount)
          throw new ApiError("Poin tidak mencukupi", 400);

        const updatedSender = await tx.user.update({
          where: { id: fromUserId },
          data: { points: { decrement: amount } },
        });

        const updatedReceiver = await tx.user.update({
          where: { id: toUserId },
          data: { points: { increment: amount } },
        });

        return { from: updatedSender, to: updatedReceiver };
      }
    );

    res.json({ message: "Transfer berhasil", data: result });
  } catch (error) {
    next(error);
  }
};
