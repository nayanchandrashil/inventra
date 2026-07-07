import api from "../lib/axios";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  error?: string;
}

export interface CategoryShort {
  id: number;
  name: string;
}

export interface SupplierShort {
  id: number;
  name: string;
  phone: string;
}

export interface Product {
  id: number;
  name: string;
  categoryId: number;
  category?: CategoryShort;
  supplierId: number;
  supplier?: SupplierShort;
  buyingPrice: string | number;
  sellingPrice: string | number;
  stock: number;
}

export type CreateProductData = {
  name: string;
  categoryId: number;
  supplierId: number;
  buyingPrice: number;
  sellingPrice: number;
  stock: number;
};

const handleApiError = (error: any, defaultMessage: string): never => {
  const serverError = error.response?.data?.error;
  const serverMessage = error.response?.data?.message;

  const finalMessage = serverError || serverMessage || defaultMessage;

  throw new Error(finalMessage);
};

export async function CreateProduct(data: CreateProductData): Promise<Product> {
  try {
    const res = await api.post<ApiResponse<Product>>("/products", data);
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to create product");
    throw error;
  }
}

export async function GetAllProducts(): Promise<Product[]> {
  try {
    const res = await api.get<ApiResponse<Product[]>>("/products");
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to fetch products");
    throw error;
  }
}

export async function GetLowStockProducts(): Promise<Product[]> {
  try {
    const res = await api.get<ApiResponse<Product[]>>("/products/low-stock");
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to fetch low stock products");
    throw error;
  }
}

export async function GetProductById(id: number): Promise<Product> {
  try {
    const res = await api.get<ApiResponse<Product>>(`/products/${id}`);
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, `Failed to fetch product with ID: ${id}`);
    throw error;
  }
}

export async function UpdateProduct(id: number, data: Partial<CreateProductData>): Promise<Product> {
  try {
    const res = await api.patch<ApiResponse<Product>>(`/products/${id}`, data);
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to update product");
    throw error;
  }
}

export async function DeleteProduct(id: number): Promise<{ success: boolean; message: string }> {
  try {
    const res = await api.delete<ApiResponse<{ success: boolean; message: string }>>(`/products/${id}`);
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to delete product");
    throw error;
  }
}
