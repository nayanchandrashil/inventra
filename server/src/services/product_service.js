import * as productRepository from "../repositories/product_repository.js";
import * as categoryRepository from "../repositories/category_repository.js";
import * as supplierRepository from "../repositories/supplier_repository.js";

export const createProduct = async (productData) => {
  const categoryId = parseInt(productData.categoryId);
  const supplierId = parseInt(productData.supplierId);

  const category = await categoryRepository.findCategoryById(categoryId);
  if (!category) throw new Error("Invalid Category ID");

  const supplier = await supplierRepository.findSupplierById(supplierId);
  if (!supplier) throw new Error("Invalid Supplier ID");

  const formattedData = {
    ...productData,
    categoryId: categoryId,
    supplierId: supplierId,
    buyingPrice: parseFloat(productData.buyingPrice),
    sellingPrice: parseFloat(productData.sellingPrice),
    stock: parseInt(productData.stock),
  };

  return await productRepository.createProduct(formattedData);
};

export const getAllProducts = async (userRole) => {
  const products = await productRepository.findAllProducts();

  if (userRole === "cashier") {
    return products.map((product) => {
      const { buyingPrice, ...safeData } = product;
      return safeData;
    });
  }
  return products;
};

export const getProductById = async (id, userRole) => {
  const product = await productRepository.findProductById(id);
  if (!product) throw new Error("Product not found");

  if (userRole === "cashier") {
    const { buyingPrice, ...safeData } = product;
    return safeData;
  }
  return product;
};

export const updateProduct = async (id, updateData) => {
  await getProductById(id);

  const formattedUpdateData = { ...updateData };

  if (formattedUpdateData.categoryId) {
    formattedUpdateData.categoryId = parseInt(formattedUpdateData.categoryId);
    const category = await categoryRepository.findCategoryById(formattedUpdateData.categoryId);
    if (!category) throw new Error("Invalid Category ID");
  }

  if (formattedUpdateData.supplierId) {
    formattedUpdateData.supplierId = parseInt(formattedUpdateData.supplierId);
    const supplier = await supplierRepository.findSupplierById(formattedUpdateData.supplierId);
    if (!supplier) throw new Error("Invalid Supplier ID");
  }

  if (formattedUpdateData.buyingPrice) formattedUpdateData.buyingPrice = parseFloat(formattedUpdateData.buyingPrice);
  if (formattedUpdateData.sellingPrice) formattedUpdateData.sellingPrice = parseFloat(formattedUpdateData.sellingPrice);
  if (formattedUpdateData.stock !== undefined) formattedUpdateData.stock = parseInt(formattedUpdateData.stock);

  return await productRepository.updateProduct(id, formattedUpdateData);
};

export const deleteProduct = async (id) => {
  await getProductById(id);
  return await productRepository.removeProduct(id);
};

export const getLowStockProducts = async (threshold) => {
  const limit = threshold ? parseInt(threshold) : 5;

  return await productRepository.findLowStockProducts(limit);
};
