import axios from "axios";
import type { AxiosRequestConfig, AxiosResponse } from "axios";

/* =========================================
   🌐 BASE URL (ENV READY)
========================================= */
// export const BASE_URL =
//   import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

// export const FILE_BASE_URL =
//   import.meta.env.VITE_FILE_BASE_URL || "http://localhost:5000";

// const host = window.location.hostname;

// export const BASE_URL =
//   host === "localhost"
//     ? "http://localhost:5001/api"
//     : `http://${host}:5001/api`;

// export const FILE_BASE_URL =
//   host === "localhost"
//     ? "http://localhost:5001"
//     : `http://${host}:5001`;


/* =========================================
   🌐 BASE URL
========================================= */

export const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://restro-backend-olp1.onrender.com/api";
  import.meta.env.VITE_API_BASE_URL ||
  "https://restro-backend-olp1.onrender.com/api";

export const FILE_BASE_URL =
  import.meta.env.VITE_FILE_BASE_URL ||
  "https://restro-backend-olp1.onrender.com";

/* =========================================
   🔥 AXIOS INSTANCE
========================================= */
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    Accept: "application/json",
  },
  timeout: 10000, // 10s safety
});

/* =========================================
   🔐 OPTIONAL CUSTOMER TOKEN
========================================= */
apiClient.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem("customer_token") ||
      sessionStorage.getItem("customer_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* =========================================
   ❗ RESPONSE ERROR HANDLING
========================================= */
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("Customer API Error:", error?.response?.data || error.message);

    return Promise.reject(
      error?.response?.data || {
        message: "Something went wrong. Please try again.",
      }
    );
  }
);

/* =========================================
   🔗 CUSTOMER API PATHS
========================================= */
export const CUSTOMER_PATH = {
  /* ---------- MENU ---------- */
  GetCategories: "/menu/category",
  GetDishes: "/menu/dish",
  GetDishById: (id: string) => `/menu/dish/${id}`,

  /* ---------- ORDERS ---------- */
  ActiveOrder: (tableId: string) => `/orders/active/${tableId}`,
  PlaceOrder: "/orders/place",
  // CreateOrder: "/orders/create",
  GetOrderById: (id: string) => `/orders/${id}`,
  DeleteOrder: (id: string) => `/orders/${id}`,
  
GetPublicOrderStatus: (id: string) => `/orders/public/${id}`,

  /* ---------- TABLES ---------- */
  GetTables: "/tables",
  GetPublicTable: (tableId: string) => `/tables/public/${tableId}`,
  GetPublicMenu: (tableId: string) => `/menu/public/menu/${tableId}`,


  /* ---------- REVIEWS ---------- */
SubmitReview: "/reviews/submit",

Reviews: "/reviews", // GET all reviews
CreateReview: "/reviews", // POST create review
GetReviewById: (id: string) => `/reviews/${id}`,
UpdateReview: (id: string) => `/reviews/${id}`,
DeleteReview: (id: string) => `/reviews/${id}`,

  
} as const;

/* =========================================
   ✅ GENERIC API HELPER
========================================= */
type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export default async function customerAPI<T = any>(
  method: HttpMethod,
  path: string,
  data?: unknown,
  config?: AxiosRequestConfig
): Promise<T> {
  const res: AxiosResponse<T> = await apiClient({
    method,
    url: path,
    data,
    ...config,
  });

  return res.data;
}