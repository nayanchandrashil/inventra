import prisma from "../prisma_client.js";

export const findProductById = async (id) => {
  return await prisma.product.findUnique({
    where: { id: parseInt(id) },
    include: {
      category: true,
      supplier: true,
    },
  });
};

export const createProduct = async (data) => {
  return await prisma.product.create({
    data,
  });
};

export const findAllProducts = async () => {
  return await prisma.product.findMany({
    orderBy: { id: "desc" },
    include: {
      category: { select: { id: true, name: true } },
      supplier: { select: { id: true, name: true, phone: true } },
    },
  });
};

export const updateProduct = async (id, data) => {
  return await prisma.product.update({
    where: { id: parseInt(id) },
    data,
  });
};

export const removeProduct = async (id) => {
  return await prisma.product.delete({
    where: { id: parseInt(id) },
  });
};

export const findLowStockProducts = async (threshold) => {
  return await prisma.product.findMany({
    where: {
      stock: {
        lte: parseInt(threshold),
      },
    },
    orderBy: { stock: "asc" },
    include: {
      category: { select: { id: true, name: true } },
      supplier: { select: { id: true, name: true, phone: true } },
    },
  });
};
