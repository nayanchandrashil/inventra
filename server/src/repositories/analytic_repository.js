import prisma from "../prisma_client.js";

export const getSalesSummary = async (startDate, endDate) => {
  return await prisma.sales.aggregate({
    where: {
      createdAt: {
        gte: startDate,
        lte: endDate,
      },
    },
    _sum: {
      totalAmount: true,
      totalProfit: true,
    },
    _count: {
      id: true,
    },
  });
};

export const getTopSellingProducts = async (limit = 5) => {
  const topProducts = await prisma.salesItem.groupBy({
    by: ["productId"],
    _sum: {
      quantity: true,
    },
    orderBy: {
      _sum: {
        quantity: "desc",
      },
    },
    take: limit,
  });

  const productIds = topProducts.map((p) => p.productId);
  const productsData = await prisma.product.findMany({
    where: { id: { in: productIds } },
    select: { id: true, name: true },
  });

  return topProducts.map((tp) => ({
    productId: tp.productId,
    name: productsData.find((p) => p.id === tp.productId)?.name || "Unknown",
    totalSold: tp._sum.quantity,
  }));
};
