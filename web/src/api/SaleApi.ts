import api from "../lib/axios";
import type { Product } from "./ProductApi";
import type { Staff } from "./AuthApi";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  error?: string;
}

export type PaymentMethod = "cash" | "bangla_qr";

export interface SalesItem {
  id?: number;
  salesId?: number;
  productId: number;
  product?: Product;
  quantity: number;
  unitPrice: number | string;
  subtotal: number | string;
}

export interface Sales {
  id: number;
  cashierId: number;
  cashier?: Staff;
  totalAmount: number | string;
  totalProfit: number | string;
  paymentMethod: PaymentMethod;
  created_at: string;
  SalesItems?: SalesItem[];
}

export type CreateSaleData = {
  paymentMethod: PaymentMethod;
  items: {
    productId: number;
    quantity: number;
    unitPrice: number;
    subtotal: number;
  }[];
};

const handleApiError = (error: any, defaultMessage: string): never => {
  const finalMessage = error.response?.data?.error || error.response?.data?.message || defaultMessage;
  throw new Error(finalMessage);
};

export async function CreateSale(data: CreateSaleData): Promise<Sales> {
  try {
    const res = await api.post<ApiResponse<Sales>>("/sales", data);
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to create sale");
    throw error;
  }
}

export async function GetAllSales(): Promise<Sales[]> {
  try {
    const res = await api.get<ApiResponse<Sales[]>>("/sales");
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to fetch sales history");
    throw error;
  }
}

export async function GetSaleById(id: number): Promise<Sales> {
  try {
    const res = await api.get<ApiResponse<Sales>>(`/sales/${id}`);
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to fetch sale details");
    throw error;
  }
}
