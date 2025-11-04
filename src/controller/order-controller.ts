import { Request, Response } from "express";
import { orders, Order } from "../models/order-model";
import { products } from "../models/product-model";

export const getOrders = (req: Request, res: Response) => {
  res.json(orders);
};

export const createOrder = (req: Request, res: Response) => {
  const { items } = req.body;

  const isValid = items.every((item: any) =>
    products.some((p) => p.id === item.productId)
  );

  if (!isValid) {
    return res
      .status(400)
      .json({ message: "Invalid productId in order items" });
  }

  const newOrder: Order = {
    id: orders.length + 1,
    items,
  };

  orders.push(newOrder);

  res.status(201).json(newOrder);
};
