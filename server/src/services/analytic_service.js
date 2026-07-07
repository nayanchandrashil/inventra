import * as analyticRepository from "../repositories/analytic_repository.js";

export const getAnalyticSummary = async (range) => {
  let startDate = new Date();
  const endDate = new Date();

  if (range === "today") {
    startDate.setHours(0, 0, 0, 0);
  } else if (range === "7days") {
    startDate.setDate(endDate.getDate() - 7);
  } else {
    startDate.setDate(endDate.getDate() - 30);
  }

  const summary = await analyticRepository.getSalesSummary(startDate, endDate);

  return {
    totalRevenue: summary._sum.totalAmount || 0,
    totalProfit: summary._sum.totalProfit || 0,
    totalSalesCount: summary._count.id || 0,
    dateRange: { startDate, endDate },
  };
};

export const getTopProducts = async (limit) => {
  const parsedLimit = limit ? parseInt(limit) : 5;
  return await analyticRepository.getTopSellingProducts(parsedLimit);
};
