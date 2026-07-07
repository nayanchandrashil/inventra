import express from "express";
import * as analyticController from "../controllers/analytic_controller.js";
import { requireAuth, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/summary", requireAuth, authorizeRoles("admin"), analyticController.getSummary);
router.get("/top-products", requireAuth, authorizeRoles("admin"), analyticController.getTopSellingProducts);

export default router;
