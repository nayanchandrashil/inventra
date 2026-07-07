import * as categoryRepository from "../repositories/category_repository.js";

export const createCategory = async (categoryData) => {
  const existingCategory = await categoryRepository.findCategoryByName(categoryData.name);
  if (existingCategory) {
    throw new Error("Category name already exists");
  }
  return await categoryRepository.createCategory(categoryData);
};

export const getAllCategories = async () => {
  return await categoryRepository.findAllCategories();
};

export const getCategoryById = async (id) => {
  const category = await categoryRepository.findCategoryById(id);
  if (!category) {
    throw new Error("Category not found");
  }
  return category;
};

export const updateCategory = async (id, updateData) => {
  await getCategoryById(id);

  if (updateData.name) {
    const nameConflict = await categoryRepository.findCategoryByName(updateData.name);
    if (nameConflict && nameConflict.id !== parseInt(id)) {
      throw new Error("Another category already has this name");
    }
  }

  return await categoryRepository.updateCategory(id, updateData);
};

export const deleteCategory = async (id) => {
  await getCategoryById(id);
  return await categoryRepository.removeCategory(id);
};
