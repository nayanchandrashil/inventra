import { auth } from "../config/firebase_config.js";
import * as authRepo from "../repositories/auth_repository.js";

export const loginWithFirebaseToken = async (token) => {
  if (!token) {
    throw new Error("No token provided");
  }

  const decodedToken = await auth.verifyIdToken(token);
  const firebaseUid = decodedToken.uid;

  const staff = await authRepo.getStaffByFirebaseUid(firebaseUid);

  if (!staff) {
    throw new Error("User not found in our database");
  }

  if (staff.status === "block") {
    throw new Error("Your account has been blocked");
  }

  return staff;
};
