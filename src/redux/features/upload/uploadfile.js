import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "universal-cookie";

const cookies = new Cookies();

export const uploadApi = createApi({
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

  tagTypes: ["file"],

  endpoints: (builder) => ({
    uploadFile: builder.mutation({
      query: (file) => {
        const formData = new FormData();

        formData.append("file", file);

        return {
          url: "/upload",
          method: "POST",
          body: formData,
        };
      },

      invalidatesTags: ["file"],
    }),
  }),
});

export const {
  useUploadFileMutation,
} = uploadApi;