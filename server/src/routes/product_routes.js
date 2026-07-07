import express from "express";
import * as productController from "../controllers/product_controller.js";
import { requireAuth, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", requireAuth, authorizeRoles("admin"), productController.createProduct);

router.get("/", requireAuth, authorizeRoles("admin", "cashier"), productController.getAllProducts);

router.get("/low-stock", requireAuth, productController.getLowStockProducts);

router.get("/:id", requireAuth, authorizeRoles("admin", "cashier"), productController.getProductById);

router.patch("/:id", requireAuth, authorizeRoles("admin"), productController.updateProduct);

router.delete("/:id", requireAuth, authorizeRoles("admin"), productController.deleteProduct);

export default router;
