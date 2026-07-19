import { create } from "zustand";
import type { Staff } from "@/api/AuthApi";
import { LoginAdmin, LoginCashier, LogoutAdmin, LogoutCashier, VerifyAuthSession } from "@/api/AuthApi";
import { StaffRole } from "@/enum/StaffStatus";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";

interface AuthState {
  isAuthenticated: boolean;
  staff: Staff | null;
  isAuthChecking: boolean;

  setAuthChecking: (status: boolean) => void;
  loginAdmin: (firebaseToken: string) => Promise<void>;
  loginCashier: (firebaseToken: string) => Promise<void>;
  checkSession: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useAccountStore = create<AuthState>()((set, get) => ({
  isAuthenticated: false,
  staff: null,
  isAuthChecking: true,

  setAuthChecking: (status: boolean) => set({ isAuthChecking: status }),
  loginAdmin: async (firebaseToken: string) => {
    try {
      const res = await LoginAdmin(firebaseToken);
      if (res.staff) {
        set({
          isAuthenticated: true,
          staff: res.staff,
        });
      }
    } catch (error) {
      console.error("Store: Admin login failed", error);
      throw error;
    }
  },

  loginCashier: async (firebaseToken: string) => {
    try {
      const res = await LoginCashier(firebaseToken);
      if (res.staff) {
        set({
          isAuthenticated: true,
          staff: res.staff,
        });
      }
    } catch (error) {
      console.error("Store: Cashier login failed", error);
      throw error;
    }
  },

  checkSession: async () => {
    try {
      set({ isAuthChecking: true });
      const staffData = await VerifyAuthSession();

      set({
        isAuthenticated: true,
        staff: staffData,
        isAuthChecking: false,
      });
    } catch (error) {
      console.error("Store: Session verification failed", error);
      set({
        isAuthenticated: false,
        staff: null,
        isAuthChecking: false,
      });
    }
  },

  logout: async () => {
    const { staff } = get();

    try {
      if (staff?.role === StaffRole.admin) {
        await LogoutAdmin();
      } else if (staff?.role === StaffRole.cashier) {
        await LogoutCashier();
      }
    } catch (error) {
      console.error("Store: Backend logout API failed, but proceeding with local logout", error);
    }

    try {
      await signOut(auth);
    } catch (error) {
      console.error("Store: Firebase signout failed", error);
    } finally {
      set({
        isAuthenticated: false,
        staff: null,
      });
    }
  },
}));
