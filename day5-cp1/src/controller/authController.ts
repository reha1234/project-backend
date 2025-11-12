import { Request, Response } from "express";
import { prisma } from "../config/prisma";
import { hashPassword, comparePassword, encryptToken } from "../utils/encrypt";
import { validateRegisterInput } from "../utils/validation";
import { generateToken } from "../config/jwt";

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    validateRegisterInput(email, password);

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser)
      return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await hashPassword(password);
    const newUser = await prisma.user.create({
      data: { name, email, password: hashedPassword },
    });

    res.status(201).json({ message: "User registered", user: newUser });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isValid = await comparePassword(password, user.password);
    if (!isValid)
      return res.status(401).json({ message: "Invalid credentials" });

    const token = generateToken({ id: user.id, role: user.role });
    res.json({ message: "Login successful", token });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const resetPasswordToken = async (req: Request, res: Response) => {
  const token = generateToken({ email: req.body.email });
  const encrypted = encryptToken(token);
  res.json({ reset_token: encrypted });
};
