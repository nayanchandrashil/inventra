import * as staffRepository from "../repositories/staff_repository.js";

export const createStaff = async (staffData) => {
  const existingStaff = await staffRepository.findByEmail(staffData.email);
  if (existingStaff) {
    throw new Error("Email already registered");
  }

  const existingUid = await staffRepository.findByFirebaseUid(staffData.firebase_uid);
  if (existingUid) {
    throw new Error("Firebase UID already exists");
  }

  return await staffRepository.create({
    firebase_uid: staffData.firebase_uid,
    name: staffData.name,
    email: staffData.email,
    role: staffData.role,
    status: staffData.status || "active",
  });
};

export const getAllStaff = async () => {
  return await staffRepository.findAll();
};

export const getStaffById = async (id) => {
  const staff = await staffRepository.findById(id);
  if (!staff) {
    throw new Error("Staff not found");
  }
  return staff;
};

export const updateStaff = async (id, updateData) => {
  await getStaffById(id);
  return await staffRepository.update(id, updateData);
};

export const deleteStaff = async (id) => {
  await getStaffById(id);
  return await staffRepository.remove(id);
};
