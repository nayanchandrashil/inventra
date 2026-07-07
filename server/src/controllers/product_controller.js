import * as productService from "../services/product_service.js";

export const createProduct = async (req, res) => {
  try {
    const { name, categoryId, supplierId, buyingPrice, sellingPrice, stock } = req.body;

    if (!name || !categoryId || !supplierId || !buyingPrice || !sellingPrice || stock === undefined) {
      return res.status(400).json({ status: "fail", message: "All fields are required" });
    }
    const newProduct = await productService.createProduct(req.body);

    return res.status(201).json({
      status: "success",
      message: "Product created successfully",
      data: newProduct,
    });
  } catch (error) {
    return res.status(400).json({ status: "error", message: error.message });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const userRole = req.user.role;
    const products = await productService.getAllProducts(userRole);

    return res.status(200).json({ status: "success", data: products });
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const userRole = req.user.role;
    const product = await productService.getProductById(req.params.id, userRole);

    return res.status(200).json({ status: "success", data: product });
  } catch (error) {
    return res.status(404).json({ status: "error", message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await productService.updateProduct(req.params.id, req.body);

    return res.status(200).json({
      status: "success",
      message: "Product updated successfully",
      data: updatedProduct,
    });
  } catch (error) {
    return res.status(400).json({ status: "error", message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    await productService.deleteProduct(req.params.id);
    return res.status(200).json({
      status: "success",
      message: "Product deleted successfully",
    });
  } catch (error) {
    return res.status(400).json({ status: "error", message: error.message });
  }
};

export const getLowStockProducts = async (req, res) => {
  try {
    const threshold = req.query.threshold;

    const products = await productService.getLowStockProducts(threshold);

    return res.status(200).json({ status: "success", data: products });
  } catch (error) {
    return res.status(400).json({ status: "error", message: error.message });
  }
};
