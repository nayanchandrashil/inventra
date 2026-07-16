import { create } from "zustand";
import {
  Category,
  CreateCategoryData,
  GetAllCategories,
  CreateCategory,
  UpdateCategory,
  DeleteCategory,
} from "@/api/CategoryApi";

interface CategoryState {
  categories: Category[];
  isLoading: boolean;
  error: string | null;

  fetchCategories: () => Promise<void>;
  addCategory: (data: CreateCategoryData) => Promise<void>;
  editCategory: (id: number, data: CreateCategoryData) => Promise<void>;
  removeCategory: (id: number) => Promise<void>;
}

export const useCategoryStore = create<CategoryState>((set) => ({
  categories: [],
  isLoading: false,
  error: null,

  fetchCategories: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await GetAllCategories();
      set({ categories: data, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  addCategory: async (data) => {
    try {
      const newCategory = await CreateCategory(data);
      set((state) => ({ categories: [...state.categories, newCategory] }));
    } catch (error: any) {
      throw error;
    }
  },

  editCategory: async (id, data) => {
    try {
      const updatedCategory = await UpdateCategory(id, data);
      set((state) => ({
        categories: state.categories.map((cat) => (cat.id === id ? updatedCategory : cat)),
      }));
    } catch (error: any) {
      throw error;
    }
  },

  removeCategory: async (id) => {
    try {
      await DeleteCategory(id);
      set((state) => ({
        categories: state.categories.filter((cat) => cat.id !== id),
      }));
    } catch (error: any) {
      throw error;
    }
  },
}));
