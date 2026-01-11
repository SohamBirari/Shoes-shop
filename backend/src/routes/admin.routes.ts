import { Router } from "express";
import multer from "multer";
import { authenticate } from "../middleware/auth.middleware";
import { isAdmin } from "../middleware/admin.middleware";
import {
  addProduct,
  updateProduct,
  deleteProduct,
  getAllOrders
} from "../controllers/admin.controller";

const router = Router();

// ---------------- MULTER CONFIG ----------------
const storage = multer.diskStorage({
  destination: "uploads",
  filename: (_req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 2 * 1024 * 1024 // 2MB
  },
  fileFilter: (_req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/png"];
    if (!allowedTypes.includes(file.mimetype)) {
      return cb(new Error("Only JPG and PNG images are allowed"));
    }
    cb(null, true);
  }
});

// ---------------- PRODUCT ROUTES ----------------
router.post(
  "/products",
  authenticate,
  isAdmin,
  upload.single("image"),
  addProduct
);

router.put(
  "/products/:id",
  authenticate,
  isAdmin,
  upload.single("image"),
  updateProduct
);

router.delete(
  "/products/:id",
  authenticate,
  isAdmin,
  deleteProduct
);

// ---------------- ORDERS ROUTE ----------------
router.get(
  "/orders",
  authenticate,
  isAdmin,
  getAllOrders
);

export default router;
