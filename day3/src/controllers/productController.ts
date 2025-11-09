import { Request, Response } from "express";
import prisma from "../config/db";

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, price, stock } = req.body;
    const product = await prisma.product.create({
      data: { name, price, stock },
    });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Error creating product", error });
  }
};

export const getProducts = async (req: Request, res: Response) => {
  try {
    const {
      minPrice,
      maxPrice,
      sortBy = "price",
      order = "asc",
      limit = "10",
      offset = "0",
    } = req.query;

    const filters: any = {};
    if (minPrice || maxPrice) {
      filters.price = {};
      if (minPrice) filters.price.gte = parseFloat(minPrice as string);
      if (maxPrice) filters.price.lte = parseFloat(maxPrice as string);
    }

    const products = await prisma.product.findMany({
      where: filters,
      orderBy: { [sortBy as string]: order === "desc" ? "desc" : "asc" },
      skip: parseInt(offset as string),
      take: parseInt(limit as string),
    });

    const total = await prisma.product.count({ where: filters });

    res.json({
      total,
      limit: Number(limit),
      offset: Number(offset),
      data: products,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching products", error });
  }
};
