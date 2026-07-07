import express from "express";
import * as salesController from "../controllers/sales_controller.js";
import { requireAuth, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", requireAuth, authorizeRoles("cashier"), salesController.createSale);

router.get("/", requireAuth, authorizeRoles("admin", "cashier"), salesController.getAllSales);

router.get("/:id", requireAuth, authorizeRoles("admin", "cashier"), salesController.getSaleById);

export default router;
