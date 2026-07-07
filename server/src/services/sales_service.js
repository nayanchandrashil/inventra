import * as salesRepository from "../repositories/sales_repository.js";
import * as productRepository from "../repositories/product_repository.js";
import * as staffRepository from "../repositories/staff_repository.js";

export const processSale = async (cashierId, paymentMethod, items) => {
  if (!items || items.length === 0) {
    throw new Error("No items provided for sale");
  }

  let totalAmount = 0;
  let totalProfit = 0;
  const salesItemsData = [];
  const productUpdates = [];

  for (const item of items) {
    const product = await productRepository.findProductById(item.productId);

    if (!product) {
      throw new Error(`Product with ID ${item.productId} not found`);
    }

    if (product.stock < item.quantity) {
      throw new Error(`Not enough stock for ${product.name}. Available: ${product.stock}`);
    }

    const sellingPrice = Number(product.sellingPrice);
    const buyingPrice = Number(product.buyingPrice);
    const quantity = Number(item.quantity);

    const subtotal = sellingPrice * quantity;
    const itemProfit = (sellingPrice - buyingPrice) * quantity;

    totalAmount += subtotal;
    totalProfit += itemProfit;

    salesItemsData.push({
      productId: product.id,
      quantity: quantity,
      unitPrice: sellingPrice,
      subtotal: subtotal,
    });

    productUpdates.push({
      productId: product.id,
      quantity: quantity,
    });
  }

  const salesData = {
    cashierId: parseInt(cashierId),
    paymentMethod: paymentMethod,
    totalAmount: totalAmount,
    totalProfit: totalProfit,
  };

  return await salesRepository.createSalesTransaction(salesData, salesItemsData, productUpdates);
};

export const getAllSales = async (userRole) => {
  const sales = await salesRepository.findAllSales();

  if (userRole === "cashier") {
    return sales.map((sale) => {
      const { totalProfit, ...safeData } = sale;
      return safeData;
    });
  }
  return sales;
};

export const getSalesById = async (id, userRole) => {
  const sale = await salesRepository.findSalesById(id);
  if (!sale) throw new Error("Sale record not found");

  if (userRole === "cashier") {
    const { totalProfit, ...safeData } = sale;
    return safeData;
  }
  return sale;
};
