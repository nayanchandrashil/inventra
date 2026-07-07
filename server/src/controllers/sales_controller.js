import * as salesService from "../services/sales_service.js";

export const createSale = async (req, res) => {
  try {
    const { cashierId, paymentMethod, items } = req.body;

    if (!cashierId || !paymentMethod || !items) {
      return res.status(400).json({ status: "fail", message: "Incomplete sales data provided" });
    }

    const newSale = await salesService.processSale(cashierId, paymentMethod, items);

    return res.status(201).json({
      status: "success",
      message: "Payment successful. Sale completed!",
      data: newSale,
    });
  } catch (error) {
    return res.status(400).json({ status: "error", message: error.message });
  }
};

export const getAllSales = async (req, res) => {
  try {
    const userRole = req.user.role;
    const sales = await salesService.getAllSales(userRole);

    return res.status(200).json({ status: "success", data: sales });
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
};

export const getSaleById = async (req, res) => {
  try {
    const userRole = req.user.role;
    const sale = await salesService.getSalesById(req.params.id, userRole);

    return res.status(200).json({ status: "success", data: sale });
  } catch (error) {
    return res.status(404).json({ status: "error", message: error.message });
  }
};
