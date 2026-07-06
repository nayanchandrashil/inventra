import { auth } from "../config/firebase_config.js";
import prisma from "../prisma_client.js";

export const requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: No token provided!",
      });
    }

    const token = authHeader.split(" ")[1];

    const decodedToken = await auth.verifyIdToken(token);

    const staff = await prisma.staff.findUnique({
      where: { firebase_uid: decodedToken.uid },
    });

    if (!staff) {
      return res.status(403).json({
        success: false,
        message: "Forbidden: User not found in our database!",
      });
    }

    if (staff.status === "block") {
      return res.status(403).json({
        success: false,
        message: "Forbidden: Your account has been blocked!",
      });
    }

    req.user = staff;

    next();
  } catch (error) {
    console.error("🔒 Auth Middleware Error:", error.message);
    return res.status(401).json({
      success: false,
      message: "Unauthorized: Invalid or expired token!",
    });
  }
};

export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Forbidden: ${req.user.role} is not allowed to access this resource!`,
      });
    }

    next();
  };
};
