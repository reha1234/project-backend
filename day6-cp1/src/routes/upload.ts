import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import path from "path";
import fs from "fs";

const prisma = new PrismaClient();

/**
 * Handler untuk upload profile picture
 * - form field: "file" (gambar)
 * - form field: "userId" (opsional)
 */
export async function uploadProfileHandler(req: Request, res: Response) {
  try {
    // file dari multer
    const file = (req as any).file;
    const userId = req.body.userId;

    if (!file) {
      return res.status(400).json({ error: "Tidak ada file yang diupload" });
    }

    // path relatif file
    const relativePath = path.relative(process.cwd(), file.path);

    let user;

    if (userId) {
      const idNum = parseInt(userId, 10);

      // ✅ Validasi user ada sebelum update
      const existingUser = await prisma.user.findUnique({
        where: { id: idNum },
      });

      if (!existingUser) {
        // hapus file yang sudah tersimpan karena user tidak ada
        if (fs.existsSync(file.path)) fs.unlinkSync(file.path);
        return res
          .status(404)
          .json({ error: `User dengan id ${idNum} tidak ditemukan` });
      }

      // update user
      user = await prisma.user.update({
        where: { id: idNum },
        data: { profilePicture: relativePath },
      });
    } else {
      // buat user baru jika userId tidak diberikan
      user = await prisma.user.create({
        data: {
          email: `user_${Date.now()}@example.com`,
          profilePicture: relativePath,
        },
      });
    }

    // kirim response sukses
    return res.json({
      success: true,
      data: {
        userId: user.id,
        profilePicture: user.profilePicture,
      },
    });
  } catch (err: any) {
    // hapus file jika terjadi error
    if ((req as any).file && fs.existsSync((req as any).file.path)) {
      try {
        fs.unlinkSync((req as any).file.path);
      } catch {}
    }
    console.error(err);
    return res
      .status(500)
      .json({ error: err.message || "Internal server error" });
  }
}
