import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "universal-cookie";

const cookies = new Cookies();

export const productsApi = createApi({
  reducerPath: "uploadApi",

  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API,

    prepareHeaders: (headers) => {
      const token = cookies.get("token");

      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }

      return headers;
    },
  }),

  tagTypes: ["products"],

  endpoints: (builder) => ({
        // ترجع  عدد المنتجات التي كميتها منخفضة

    getLowAmountProducts: builder.query({
        query: (id) => "/pharmacies/me/near-out-of-stock/count",
        providesTags: ["products"],
    }),
        // ترجع عدد الطلبات قيد التنفيذ
        getInProgressOrders: builder.query({
          query: () => {
            console.log("QUERY CALLED");
            return "/orders/pharmacy/in-progress/count";
          },
        }),
       // ترجع عدد الطلبات الجديدة 
       getNewOrders: builder.query({
        query: (id) => "/orders/pharmacy",
        providesTags: ["products"],
    }),

   
  }),
});

export const {
  useGetLowAmountProductsQuery,
  useGetInProgressOrdersQuery,
  useGetNewOrdersQuery

} = productsApi;