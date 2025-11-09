import bcrypt from "bcryptjs";
import prisma from "../models/prismaClient";

export async function registerSupplier(
  email: string,
  password: string,
  name: string
) {
  const salt = await bcrypt.genSalt(10);
  const hashed = await bcrypt.hash(password, salt);
  const user = await prisma.user.create({
    data: { email, password: hashed, name, role: "supplier" },
  });
  return user;
}
