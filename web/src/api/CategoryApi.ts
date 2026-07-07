import api from "../lib/axios";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  error?: string;
}

export interface Category {
  id: number;
  name: string;
}

export type CreateCategoryData = {
  name: string;
};

const handleApiError = (error: any, defaultMessage: string): never => {
  const serverError = error.response?.data?.error;
  const serverMessage = error.response?.data?.message;

  const finalMessage = serverError || serverMessage || defaultMessage;

  throw new Error(finalMessage);
};

export async function CreateCategory(data: CreateCategoryData): Promise<Category> {
  try {
    const res = await api.post<ApiResponse<Category>>("/categories", data);
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to create category");
    throw error;
  }
}

export async function GetAllCategories(): Promise<Category[]> {
  try {
    const res = await api.get<ApiResponse<Category[]>>("/categories");
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to fetch categories");
    throw error;
  }
}

export async function GetCategoryById(id: number): Promise<Category> {
  try {
    const res = await api.get<ApiResponse<Category>>(`/categories/${id}`);
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, `Failed to fetch category with ID: ${id}`);
    throw error;
  }
}

export async function UpdateCategory(id: number, data: CreateCategoryData): Promise<Category> {
  try {
    const res = await api.patch<ApiResponse<Category>>(`/categories/${id}`, data);
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to update category");
    throw error;
  }
}

export async function DeleteCategory(id: number): Promise<{ success: boolean; message: string }> {
  try {
    const res = await api.delete<ApiResponse<{ success: boolean; message: string }>>(`/categories/${id}`);
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to delete category");
    throw error;
  }
}
