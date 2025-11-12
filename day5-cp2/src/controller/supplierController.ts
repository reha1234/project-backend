import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../connection/client";

export const registerSupplier = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields required" });

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing)
      return res.status(400).json({ message: "Email already used" });

    const hashed = await bcrypt.hash(password, 10);

    const supplier = await prisma.user.create({
      data: { name, email, password: hashed, role: "SUPPLIER" },
    });

    res.status(201).json({ message: "Supplier registered", supplier });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const loginSupplier = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const supplier = await prisma.user.findUnique({ where: { email } });
    if (!supplier)
      return res.status(400).json({ message: "Invalid email or password" });

    const match = await bcrypt.compare(password, supplier.password);
    if (!match)
      return res.status(400).json({ message: "Invalid email or password" });

    const token = jwt.sign(
      { id: supplier.id, email: supplier.email, role: supplier.role },
      process.env.JWT_SECRET!,
      { expiresIn: "1h" }
    );

    res.json({ message: "Login success", token });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
