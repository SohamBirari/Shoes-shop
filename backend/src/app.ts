import dotenv from "dotenv";
dotenv.config();

import express, { Request, Response } from "express";
import cors from "cors";
import path from "path";

// routes
import productRoutes from "./routes/product.routes";
import authRoutes from "./routes/auth.routes";
import orderRoutes from "./routes/order.routes";
import adminRoutes from "./routes/admin.routes";

const app = express();

// ---------------- MIDDLEWARE ----------------
app.use(cors());
app.use(express.json());

// ---------------- STATIC FILES (IMAGES) ----------------
app.use(
  "/uploads",
  express.static(path.join(__dirname, "../uploads"))
);

// ---------------- HEALTH CHECK ----------------
app.get("/", (_req: Request, res: Response) => {
  res.send("Shoes Shop Backend Running 🚀");
});

// ---------------- API ROUTES ----------------
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);

export default app;
