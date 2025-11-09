import { Request, Response, NextFunction } from "express";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err);
  if (err instanceof ApiError) {
    return res.status(err.status).json({ error: err.message });
  }
  if (err.code === "P2002") {
    return res.status(409).json({ error: "Data unik sudah ada" });
  }
  res.status(500).json({ error: "Internal server error" });
};
