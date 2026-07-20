export const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";
export const CLIENT_URL =
  import.meta.env.VITE_CLIENT_URL || "http://localhost:5174";

export const API_ENDPOINTS = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    logout: "/auth/logout",
    me: "/auth/me",
    updateProfile: "/auth/update-profile",
    changePassword: "/auth/change-password",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
    verifyEmail: "/auth/verify-email",
    resendVerification: "/auth/resend-verification",
  },
  products: "/products",
  categories: "/categories",
  orders: "/orders",
  users: "/users",
  reviews: "/reviews",
  upload: "/upload",
  discount: "/discount",
  dashboard: "/dashboard",
  wishlist: "/wishlist",
} as const;
