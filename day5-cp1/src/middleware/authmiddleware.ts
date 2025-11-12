import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export interface AuthRequest extends Request {
  user?: any;
}

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  console.log("Authorization Header:", authHeader);
  const token = authHeader?.split(" ")[1];
  console.log("Extracted Token:", token);

  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    console.log("JWT_SECRET from env:", process.env.JWT_SECRET);

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret_key");
    console.log("Decoded Token:", decoded);
    req.user = decoded;
    next();
  } catch (err) {
    console.error("JWT Error:", err);
    res.status(403).json({ message: "Invalid token" });
  }
};
