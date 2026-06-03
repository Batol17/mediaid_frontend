import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "universal-cookie";

const cookies = new Cookies();

export const pharmacyApi = createApi({
    reducerPath: "pharmacyApi",

    baseQuery: fetchBaseQuery({
        baseUrl: import.meta.env.VITE_API,

        prepareHeaders: (headers) => {
            const token = cookies.get("token");

            if (token) {
                headers.set("Authorization", `Bearer ${token}`);
            }

            headers.set("Content-Type", "application/json");

            return headers;
        },
    }),

    tagTypes: ["Pharmacy"],

    endpoints: (builder) => ({

        // إنشاء / إرسال بيانات صيدلية
        createPharmacy: builder.mutation({
            query: (userData) => ({
                url: "/pharmacies",
                method: "POST",
                body: userData,
            }),
            invalidatesTags: ["Pharmacy"],
        }),

        // (اختياري) جلب الصيدليات
        getPharmaciesDetail: builder.query({
            query: () => ({
                url: "emergency-orders/pharmacy/requests",
                method: "GET",
            }),
            providesTags: ["Pharmacy"],
        }),

        
        getPharmacyOrders: builder.query({
            query: () => `/orders/pharmacy/all`,
            providesTags: ["Pharmacy"],
        }),
        getPharmacyEmergencyOrders: builder.query({
            query: () => `emergency-orders/pharmacy/summary`,
            providesTags: ["Pharmacy"],
        }),


    }),
});

// hooks الجاهزة للاستخدام داخل React components
export const {
    useCreatePharmacyMutation,
    useGetPharmaciesDetailQuery,
    useGetPharmacyOrdersQuery,
    useGetPharmacyEmergencyOrdersQuery
} = pharmacyApi;