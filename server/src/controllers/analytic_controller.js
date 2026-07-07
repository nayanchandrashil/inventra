import * as analyticService from "../services/analytic_service.js";

export const getSummary = async (req, res) => {
  try {
    const { range } = req.query;
    const summaryData = await analyticService.getAnalyticSummary(range);

    return res.status(200).json({ status: "success", data: summaryData });
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
};

export const getTopSellingProducts = async (req, res) => {
  try {
    const { limit } = req.query;
    const topProducts = await analyticService.getTopProducts(limit);

    return res.status(200).json({ status: "success", data: topProducts });
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
};
