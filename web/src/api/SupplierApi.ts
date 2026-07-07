import api from "../lib/axios";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  error?: string;
}

export interface Supplier {
  id: number;
  name: string;
  phone: string;
  address?: string | null;
}

export type CreateSupplierData = {
  name: string;
  phone: string;
  address?: string;
};

const handleApiError = (error: any, defaultMessage: string): never => {
  const finalMessage = error.response?.data?.error || error.response?.data?.message || defaultMessage;
  throw new Error(finalMessage);
};

export async function CreateSupplier(data: CreateSupplierData): Promise<Supplier> {
  try {
    const res = await api.post<ApiResponse<Supplier>>("/suppliers", data);
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to create supplier");
    throw error;
  }
}

export async function GetAllSuppliers(): Promise<Supplier[]> {
  try {
    const res = await api.get<ApiResponse<Supplier[]>>("/suppliers");
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to fetch suppliers");
    throw error;
  }
}

export async function GetSupplierById(id: number): Promise<Supplier> {
  try {
    const res = await api.get<ApiResponse<Supplier>>(`/suppliers/${id}`);
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to fetch supplier details");
    throw error;
  }
}

export async function UpdateSupplier(id: number, data: Partial<CreateSupplierData>): Promise<Supplier> {
  try {
    const res = await api.patch<ApiResponse<Supplier>>(`/suppliers/${id}`, data);
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to update supplier");
    throw error;
  }
}

export async function DeleteSupplier(id: number): Promise<{ success: boolean; message: string }> {
  try {
    const res = await api.delete<ApiResponse<{ success: boolean; message: string }>>(`/suppliers/${id}`);
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to delete supplier");
    throw error;
  }
}
