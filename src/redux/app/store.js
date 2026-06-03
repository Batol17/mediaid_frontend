import { configureStore } from "@reduxjs/toolkit";

import { authApi } from "../features/auth/authApi";
import { pharmacyApi } from "../features/pharmacy/pharmacyApi";
import { uploadApi } from "../features/upload/uploadfile";
import { productsApi } from "../features/products/productsApi";

export const store = configureStore({
  reducer: {
    // Auth API
    [authApi.reducerPath]: authApi.reducer,

    // Pharmacy API
    [pharmacyApi.reducerPath]:
      pharmacyApi.reducer,
     // Pharmacy API
     [uploadApi.reducerPath]:
     uploadApi.reducer,
     
     [productsApi.reducerPath]:
     productsApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      pharmacyApi.middleware,
      uploadApi.middleware
    ),
});