import axios from "axios";
import type { AxiosRequestConfig, AxiosResponse } from "axios";

/* =========================================
   🌐 BASE URL
========================================= */
export const BASE_URL = "http://localhost:5000/api";
// export const BASE_URL = "http://localhost:5001/api";

/* =========================================
   🔥 AXIOS INSTANCE
========================================= */
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

/* =========================================
   🔐 REQUEST INTERCEPTOR
   (Customer token if exists)
========================================= */
apiClient.interceptors.request.use((config) => {
  const token =
    localStorage.getItem("customer_token") ||
    sessionStorage.getItem("customer_token");

  // ⚠️ Token is optional for customer menu
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

/* =========================================
   🔗 CUSTOMER API PATHS
========================================= */
export const URL_PATH = {
  /* ---------- MENU ---------- */
  GetCategories: "/menu/category",
  GetDishes: "/menu/dish",

  /* ---------- ORDERS ---------- */
  ActiveOrder: (tableId: string) => `/orders/active/${tableId}`, // GET
  PlaceOrder: "/orders", // POST

  /* ---------- TABLE (optional, if needed) ---------- */
  GetTables: "/tables",
} as const;

/* =========================================
   ✅ API HELPER (Typed)
========================================= */
type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export default async function API<T = any>(
  method: HttpMethod,
  path: string,
  data?: unknown,
  config: AxiosRequestConfig = {}
): Promise<T> {
  const res: AxiosResponse<T> = await apiClient({
    method,
    url: path,
    data,
    ...config,
  });

  return res.data;
}