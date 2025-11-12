import { Response } from "express";
import { prisma } from "../connection/client";
import { RequestWithUser } from "../types/requestWithUser";

export const getProfile = async (req: RequestWithUser, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { id: true, email: true, name: true, role: true },
    });

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
