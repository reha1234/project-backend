import { Request, Response } from "express";
import { prisma } from "../connection/client";

// ✅ Ambil semua produk
export const getProducts = async (req: Request, res: Response) => {
  try {
    const products = await prisma.product.findMany();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: "Gagal mengambil data produk" });
  }
};

// ✅ Ambil satu produk berdasarkan ID
export const getProduct = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const product = await prisma.product.findUnique({ where: { id } });

    if (!product) {
      return res.status(404).json({ error: "Produk tidak ditemukan" });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: "Gagal mengambil data produk" });
  }
};

// ✅ Buat produk baru
export const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, price } = req.body;
    const product = await prisma.product.create({
      data: { name, price: parseFloat(price) },
    });
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: "Gagal membuat produk" });
  }
};

// ✅ Update produk berdasarkan ID
export const updateProduct = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const { name, price } = req.body;

    const updated = await prisma.product.update({
      where: { id },
      data: { name, price: parseFloat(price) },
    });

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ error: "Gagal mengubah produk" });
  }
};

// ✅ Hapus produk berdasarkan ID
export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);

    await prisma.product.delete({ where: { id } });
    res.status(200).json({ message: "Produk berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ error: "Gagal menghapus produk" });
  }
};
