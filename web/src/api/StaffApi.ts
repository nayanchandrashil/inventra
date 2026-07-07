import api from "../lib/axios";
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

export type CreateStaffData = {
  name: string;
  email: string;
  role: StaffRole;
  password?: string;
};

const handleApiError = (error: any, defaultMessage: string): never => {
  const finalMessage = error.response?.data?.error || error.response?.data?.message || defaultMessage;
  throw new Error(finalMessage);
};

export async function CreateStaff(data: CreateStaffData): Promise<Staff> {
  try {
    const res = await api.post<ApiResponse<Staff>>("/staff", data);
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to create staff");
    throw error;
  }
}

export async function GetAllStaff(): Promise<Staff[]> {
  try {
    const res = await api.get<ApiResponse<Staff[]>>("/staff");
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to fetch staff list");
    throw error;
  }
}

export async function GetStaffById(id: number): Promise<Staff> {
  try {
    const res = await api.get<ApiResponse<Staff>>(`/staff/${id}`);
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to fetch staff details");
    throw error;
  }
}

export async function UpdateStaff(
  id: number,
  data: Partial<CreateStaffData & { status: StaffStatus }>,
): Promise<Staff> {
  try {
    const res = await api.patch<ApiResponse<Staff>>(`/staff/${id}`, data);
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to update staff");
    throw error;
  }
}

export async function DeleteStaff(id: number): Promise<{ success: boolean; message: string }> {
  try {
    const res = await api.delete<ApiResponse<{ success: boolean; message: string }>>(`/staff/${id}`);
    return res.data.data;
  } catch (error: any) {
    handleApiError(error, "Failed to delete staff");
    throw error;
  }
}
