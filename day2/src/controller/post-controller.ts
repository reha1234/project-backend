import { Request, Response } from "express";
import { prisma } from "../connection/client";

// Get semua post
export const getPosts = async (req: Request, res: Response) => {
  try {
    const posts = await prisma.post.findMany({
      include: { user: true },
    });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: "Gagal mengambil data post" });
  }
};

// Get post berdasarkan ID
export const getPost = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const post = await prisma.post.findUnique({
      where: { id },
      include: { user: true },
    });
    if (!post) return res.status(404).json({ error: "Post tidak ditemukan" });
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: "Gagal mengambil data post" });
  }
};

// Create post baru
export const createPost = async (req: Request, res: Response) => {
  try {
    const { title, content, userId } = req.body;
    const post = await prisma.post.create({
      data: { title, content, userId: parseInt(userId) },
    });
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ error: "Gagal membuat produk" });
  }
};

// Update post
export const updatePost = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const { title, content } = req.body;
    const post = await prisma.post.update({
      where: { id },
      data: { title, content },
    });
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: "Gagal memperbarui post" });
  }
};

// Delete post
export const deletePost = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.post.delete({ where: { id } });
    res.json({ message: "Post berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ error: "Gagal menghapus post" });
  }
};
