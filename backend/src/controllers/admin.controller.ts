import { Request, Response } from "express";
import { pool } from "../config/db";

// ---------------- ADD PRODUCT ----------------
export const addProduct = async (req: Request, res: Response) => {
  try {
    const { name, price, category } = req.body;
    const image = req.file?.filename;

    if (!name || !price || !category || !image) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const result = await pool.query(
      `INSERT INTO products (name, price, image, category)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, price, image, category]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to add product" });
  }
};

// ---------------- UPDATE PRODUCT ----------------
export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, price, category } = req.body;
    const image = req.file?.filename;

    if (!name || !price || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }

    let query = `
      UPDATE products
      SET name = $1, price = $2, category = $3
    `;
    const values: any[] = [name, price, category];

    if (image) {
      query += `, image = $4 WHERE id = $5`;
      values.push(image, id);
    } else {
      query += ` WHERE id = $4`;
      values.push(id);
    }

    query += " RETURNING *";

    const result = await pool.query(query, values);

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update product" });
  }
};

// ---------------- DELETE PRODUCT ----------------
export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM products WHERE id = $1", [id]);

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete product" });
  }
};

// ---------------- GET ALL ORDERS (ADMIN) ----------------
export const getAllOrders = async (_req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT
        orders.id,
        orders.total,
        orders.created_at,
        users.email
      FROM orders
      JOIN users ON orders.user_id = users.id
      ORDER BY orders.created_at DESC
    `);

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};
