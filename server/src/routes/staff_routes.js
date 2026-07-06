import express from "express";
import * as staffController from "../controllers/staff_controller.js";
import { requireAuth, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", requireAuth, authorizeRoles("admin"), staffController.createStaff);
router.get("/", requireAuth, authorizeRoles("admin"), staffController.getAllStaff);
router.get("/:id", requireAuth, authorizeRoles("admin"), staffController.getStaffById);
router.patch("/:id", requireAuth, authorizeRoles("admin"), staffController.updateStaff);
router.delete("/:id", requireAuth, authorizeRoles("admin"), staffController.deleteStaff);

export default router;
