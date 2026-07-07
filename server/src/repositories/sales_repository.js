import prisma from "../prisma_client.js";

export const createSalesTransaction = async (salesData, salesItemsData, productUpdates) => {
  return await prisma.$transaction(async (tx) => {
    const sale = await tx.sales.create({
      data: {
        cashierId: salesData.cashierId,
        totalAmount: salesData.totalAmount,
        totalProfit: salesData.totalProfit,
        paymentMethod: salesData.paymentMethod,
        SalesItems: {
          create: salesItemsData,
        },
      },
      include: {
        SalesItems: {
          include: { product: { select: { name: true } } },
        },
        cashier: { select: { name: true } },
      },
    });

    for (const update of productUpdates) {
      await tx.product.update({
        where: { id: update.productId },
        data: {
          stock: { decrement: update.quantity },
        },
      });
    }

    return sale;
  });
};

export const findAllSales = async () => {
  return await prisma.sales.findMany({
    orderBy: { id: "desc" },
    include: {
      cashier: { select: { id: true, name: true } },
      SalesItems: {
        include: {
          product: { select: { id: true, name: true } },
        },
      },
    },
  });
};

export const findSalesById = async (id) => {
  return await prisma.sales.findUnique({
    where: { id: parseInt(id) },
    include: {
      cashier: { select: { id: true, name: true } },
      SalesItems: {
        include: {
          product: { select: { id: true, name: true } },
        },
      },
    },
  });
};
