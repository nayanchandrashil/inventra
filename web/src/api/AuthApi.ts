import api from "@/lib/axios";
import type { StaffRole, StaffStatus } from "../enum/StaffStatus";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  error?: string;
}

export interface Staff {
  id: number;
  firebase_uid: string;
  name: string;
  email: string;
  role: StaffRole;
  status: StaffStatus;
  created_at: string;
}

export type LoginResponseData = {
  success: boolean;
  message: string;
  role: StaffRole;
  staff?: Staff;
};

const handleApiError = (error: any, defaultMessage: string): never => {
  const serverError = error.response?.data?.error;
  const serverMessage = error.response?.data?.message;

  const finalMessage = serverError || serverMessage || defaultMessage;

  throw new Error(finalMessage);
};

export async function LoginCashier(firebaseToken: string): Promise<LoginResponseData> {
  try {
    const res = await api.post<ApiResponse<LoginResponseData>>("/auth/login", { token: firebaseToken });
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Cashier login failed");
    throw error;
  }
}

export async function LoginAdmin(firebaseToken: string): Promise<LoginResponseData> {
  try {
    const res = await api.post<ApiResponse<LoginResponseData>>("/auth/admin/login", { token: firebaseToken });
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Admin login failed");
    throw error;
  }
}

export async function LogoutCashier(): Promise<{ success: boolean; message: string }> {
  try {
    const res = await api.post<ApiResponse<{ success: boolean; message: string }>>("/auth/logout");
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Cashier logout failed");
    throw error;
  }
}

export async function LogoutAdmin(): Promise<{ success: boolean; message: string }> {
  try {
    const res = await api.post<ApiResponse<{ success: boolean; message: string }>>("/auth/admin/logout");
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Admin logout failed");
    throw error;
  }
}
export async function VerifyAuthSession(): Promise<Staff> {
  try {
    const res = await api.get<ApiResponse<Staff>>("/auth/verify");
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Session verification failed");
    throw error;
  }
}
