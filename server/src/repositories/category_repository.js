import prisma from "../prisma_client.js";

export const findCategoryByName = async (name) => {
  return await prisma.category.findUnique({
    where: { name },
  });
};

export const findCategoryById = async (id) => {
  return await prisma.category.findUnique({
    where: { id: parseInt(id) },
  });
};

export const createCategory = async (data) => {
  return await prisma.category.create({
    data,
  });
};

export const findAllCategories = async () => {
  return await prisma.category.findMany({
    orderBy: {
      name: "asc",
    },
  });
};

export const updateCategory = async (id, data) => {
  return await prisma.category.update({
    where: { id: parseInt(id) },
    data,
  });
};

export const removeCategory = async (id) => {
  return await prisma.category.delete({
    where: { id: parseInt(id) },
  });
};
