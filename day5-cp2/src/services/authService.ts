import bcrypt from "bcryptjs";
import prisma from "../models/prismaClient";

export async function registerSupplier(
  email: string,
  password: string,
  name: string
) {
  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { email, password: hashed, name, role: "supplier" },
  });
  return user;
}
