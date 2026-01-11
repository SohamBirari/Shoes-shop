import { Router } from "express";
import { placeOrder, getMyOrders } from "../controllers/order.controller";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

router.post("/", authenticate, placeOrder);
router.get("/my", authenticate, getMyOrders);

export default router;
