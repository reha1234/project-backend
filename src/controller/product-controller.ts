import { Request, Response } from "express";
import { products, Product } from "../models/product-model";

export const getProducts = (req: Request, res: Response) => {
  res.json(products);
};

export const createProduct = (req: Request, res: Response) => {
  const { name, price } = req.body;

  if (!name || !price) {
    return res.status(400).json({ message: "Name & Price required" });
  }

  const newProduct: Product = {
    id: products.length + 1,
    name,
    price,
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
};

export const updateProduct = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) return res.status(404).json({ message: "Product not found" });

  const { name, price } = req.body;
  product.name = name ?? product.name;
  product.price = price ?? product.price;

  res.json(product);
};

export const deleteProduct = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1)
    return res.status(404).json({ message: "Product not found" });

  products.splice(index, 1);

  res.json({ message: "Product deleted successfully" });
};
