import { Request, Response } from "express";
import prisma from "../prisma/client"; // pastikan path prisma client kamu sesuai

// ✅ 1. Get Posts with optional filtering by category
export const getPosts = async (req: Request, res: Response) => {
  try {
    const { category } = req.query;

    const posts = await prisma.post.findMany({
      where: category
        ? {
            category: {
              name: {
                equals: category as string,
                mode: "insensitive",
              },
            },
          }
        : {},
      include: {
        category: true,
        user: true,
      },
    });

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Error fetching posts", error });
  }
};

// ✅ 2. Get Comments per Post with Pagination
export const getCommentsByPost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { limit = "5", offset = "0" } = req.query;

    const comments = await prisma.comment.findMany({
      where: { postId: Number(id) },
      skip: Number(offset),
      take: Number(limit),
      include: { user: true },
    });

    res.json({
      postId: id,
      limit: Number(limit),
      offset: Number(offset),
      data: comments,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching comments", error });
  }
};

// ✅ 3. Grouping: Jumlah komentar per Post + optional filter
export const getCommentsSummary = async (req: Request, res: Response) => {
  try {
    const { minComments = "0", limit = "10", offset = "0" } = req.query;

    const summary = await prisma.comment.groupBy({
      by: ["postId"],
      _count: { id: true },
      orderBy: { _count: { id: "desc" } },
      skip: Number(offset),
      take: Number(limit),
      having: {
        id: {
          _count: {
            gt: Number(minComments),
          },
        },
      },
    });

    // ambil data post terkait
    const detailed = await Promise.all(
      summary.map(async (s) => {
        const post = await prisma.post.findUnique({ where: { id: s.postId } });
        return {
          postId: s.postId,
          postTitle: post?.title,
          totalComments: s._count.id,
        };
      })
    );

    res.json(detailed);
  } catch (error) {
    res.status(500).json({ message: "Error fetching comment summary", error });
  }
};
