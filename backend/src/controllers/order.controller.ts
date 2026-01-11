import { Request, Response } from "express";
import { pool } from "../config/db";

// POST /api/orders
export const placeOrder = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const { total } = req.body;

    if (!total || total <= 0) {
      return res.status(400).json({ message: "Invalid order total" });
    }

    const result = await pool.query(
      "INSERT INTO orders (user_id, total) VALUES ($1, $2) RETURNING *",
      [user.id, total]
    );

    res.status(201).json({
      message: "Order placed successfully",
      order: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to place order" });
  }
};

// GET /api/orders/my
export const getMyOrders = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;

    const result = await pool.query(
      "SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC",
      [user.id]
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};
