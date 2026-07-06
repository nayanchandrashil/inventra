import prisma from "../prisma_client.js";

export const findByEmail = async (email) => {
  return await prisma.staff.findUnique({
    where: { email },
  });
};

export const findByFirebaseUid = async (firebase_uid) => {
  return await prisma.staff.findUnique({
    where: { firebase_uid },
  });
};

export const create = async (data) => {
  return await prisma.staff.create({
    data,
  });
};

export const findAll = async () => {
  return await prisma.staff.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      createdAt: true,
    },
  });
};

export const findById = async (id) => {
  return await prisma.staff.findUnique({
    where: { id: parseInt(id) },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
    },
  });
};

export const update = async (id, data) => {
  return await prisma.staff.update({
    where: { id: parseInt(id) },
    data,
  });
};

export const remove = async (id) => {
  return await prisma.staff.delete({
    where: { id: parseInt(id) },
  });
};
