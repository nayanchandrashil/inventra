import prisma from "../prisma_client.js";

export const findSupplierByPhone = async (phone) => {
  return await prisma.supplier.findFirst({
    where: { phone },
  });
};

export const findSupplierById = async (id) => {
  return await prisma.supplier.findUnique({
    where: { id: parseInt(id) },
  });
};

export const createSupplier = async (data) => {
  return await prisma.supplier.create({
    data,
  });
};

export const findAllSuppliers = async () => {
  return await prisma.supplier.findMany({
    orderBy: {
      id: "desc",
    },
  });
};

export const updateSupplier = async (id, data) => {
  return await prisma.supplier.update({
    where: { id: parseInt(id) },
    data,
  });
};

export const removeSupplier = async (id) => {
  return await prisma.supplier.delete({
    where: { id: parseInt(id) },
  });
};
