import prisma from "../prisma_client.js";

export const getStaffByFirebaseUid = async (firebaseUid) => {
  return await prisma.staff.findUnique({
    where: { firebase_uid: firebaseUid },
  });
};
