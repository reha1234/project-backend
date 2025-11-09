import { Request, Response } from "express";
import prisma from "../config/db";

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { userId, productId, quantity } = req.body;
    const order = await prisma.order.create({
      data: { userId, productId, quantity },
    });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Error creating order", error });
  }
};

export const getOrderSummary = async (req: Request, res: Response) => {
  try {
    const { limit = "10", offset = "0" } = req.query;

    const summary = await prisma.order.groupBy({
      by: ["userId"],
      _count: { id: true },
      _sum: { quantity: true },
      orderBy: {
        userId: "asc", // ✅ tambahkan ini
      },
      skip: parseInt(offset as string),
      take: parseInt(limit as string),
    });

    const detailedSummary = await Promise.all(
      summary.map(async (s) => {
        const user = await prisma.user.findUnique({ where: { id: s.userId } });
        return {
          userId: s.userId,
          userName: user?.name,
          totalOrders: s._count.id,
          totalQuantity: s._sum.quantity,
        };
      })
    );

    res.json({
      limit: Number(limit),
      offset: Number(offset),
      data: detailedSummary,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching summary", error });
  }
};
