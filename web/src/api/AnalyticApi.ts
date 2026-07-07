import api from "../lib/axios";
import type { Product } from "./ProductApi";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  error?: string;
}

export interface DashboardSummary {
  totalSales: number | string;
  totalProfit: number | string;
  totalOrders: number;
  lowStockCount: number;
}

const handleApiError = (error: any, defaultMessage: string): never => {
  const finalMessage = error.response?.data?.error || error.response?.data?.message || defaultMessage;
  throw new Error(finalMessage);
};

export async function GetDashboardSummary(): Promise<DashboardSummary> {
  try {
    const res = await api.get<ApiResponse<DashboardSummary>>("/analytics/summary");
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to fetch dashboard summary");
    throw error;
  }
}

export async function GetTopSellingProducts(): Promise<Product[]> {
  try {
    const res = await api.get<ApiResponse<Product[]>>("/analytics/top-products");
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to fetch top products");
    throw error;
  }
}
