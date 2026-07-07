import * as categoryService from "../services/category_service.js";

export const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ status: "fail", message: "Category name is required" });
    }

    const newCategory = await categoryService.createCategory({ name });
    return res.status(201).json({
      status: "success",
      message: "Category created successfully",
      data: newCategory,
    });
  } catch (error) {
    return res.status(400).json({ status: "error", message: error.message });
  }
};

export const getAllCategories = async (req, res) => {
  try {
    const categories = await categoryService.getAllCategories();
    return res.status(200).json({ status: "success", data: categories });
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
};

export const getCategoryById = async (req, res) => {
  try {
    const category = await categoryService.getCategoryById(req.params.id);
    return res.status(200).json({ status: "success", data: category });
  } catch (error) {
    return res.status(404).json({ status: "error", message: error.message });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ status: "fail", message: "Category name is required to update" });
    }

    const updatedCategory = await categoryService.updateCategory(req.params.id, { name });
    return res.status(200).json({
      status: "success",
      message: "Category updated successfully",
      data: updatedCategory,
    });
  } catch (error) {
    return res.status(400).json({ status: "error", message: error.message });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    await categoryService.deleteCategory(req.params.id);
    return res.status(200).json({
      status: "success",
      message: "Category deleted successfully",
    });
  } catch (error) {
    return res.status(400).json({ status: "error", message: error.message });
  }
};
