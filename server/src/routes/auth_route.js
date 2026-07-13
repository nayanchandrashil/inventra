import express from "express";
import * as authController from "../controllers/auth_controller.js";
import { requireAuth } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/admin/login", authController.login);
router.post("/login", authController.login);

router.get("/verify", requireAuth, authController.verifySession);

router.post("/logout", requireAuth, authController.logout);
router.post("/admin/logout", requireAuth, authController.logout);

export default router;
