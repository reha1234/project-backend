import cors from "cors";
import { Request, Response } from "express";

export function createCorsMiddleware(allowedOrigin: string | undefined) {
  const options = {
    origin: function (
      origin: any,
      callback: (err: Error | null, allow?: boolean) => void
    ) {
      if (!origin) return callback(null, true);
      if (allowedOrigin && origin === allowedOrigin)
        return callback(null, true);
      return callback(new Error("Not allowed by CORS"));
    },
  };
  return cors(options);
}
