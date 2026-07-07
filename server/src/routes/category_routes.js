import express from "express";
import * as categoryController from "../controllers/category_controller.js";
import { requireAuth, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", requireAuth, authorizeRoles("admin"), categoryController.createCategory);

router.get("/", requireAuth, authorizeRoles("admin", "cashier"), categoryController.getAllCategories);

router.get("/:id", requireAuth, authorizeRoles("admin", "cashier"), categoryController.getCategoryById);

router.patch("/:id", requireAuth, authorizeRoles("admin"), categoryController.updateCategory);

router.delete("/:id", requireAuth, authorizeRoles("admin"), categoryController.deleteCategory);

export default router;
