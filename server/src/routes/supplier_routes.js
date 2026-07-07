import express from "express";
import * as supplierController from "../controllers/supplier_controller.js";
import { requireAuth, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", requireAuth, authorizeRoles("admin"), supplierController.createSupplier);

router.get("/", requireAuth, authorizeRoles("admin", "cashier"), supplierController.getAllSuppliers);

router.get("/:id", requireAuth, authorizeRoles("admin", "cashier"), supplierController.getSupplierById);

router.patch("/:id", requireAuth, authorizeRoles("admin"), supplierController.updateSupplier);

router.delete("/:id", requireAuth, authorizeRoles("admin"), supplierController.deleteSupplier);

export default router;
