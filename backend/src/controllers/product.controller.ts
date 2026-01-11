import { Request, Response } from "express";
import { pool } from "../config/db";

// GET /api/products
export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const { category } = req.query;

    if (category) {
      const result = await pool.query(
        "SELECT * FROM products WHERE category = $1 ORDER BY id",
        [category]
      );
      return res.json(result.rows);
    }

    const result = await pool.query("SELECT * FROM products ORDER BY id");
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch products" });
  }
};

// GET /api/products/:id
export const getProductById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM products WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch product" });
  }
};
