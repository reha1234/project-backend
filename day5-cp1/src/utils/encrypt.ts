import bcrypt from "bcrypt";
import crypto from "crypto";

export const hashPassword = async (password: string) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

export const comparePassword = async (password: string, hashed: string) => {
  return bcrypt.compare(password, hashed);
};

export const encryptToken = (token: string) => {
  const cipher = crypto.createCipheriv(
    "aes-256-cbc",
    Buffer.from("12345678901234567890123456789012"),
    Buffer.alloc(16, 0)
  );
  let encrypted = cipher.update(token, "utf8", "hex");
  encrypted += cipher.final("hex");
  return encrypted;
};
