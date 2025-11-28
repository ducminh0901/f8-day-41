import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./features/product/productSlice.js";
import { productApi } from "@/services/product";

const store = configureStore({
    reducer: {
        product: productReducer,
        [productApi.reducerPath]: productApi.reducer,
    },
    middleware: (getDefaultMiddleware) => [
        ...getDefaultMiddleware(),
        productApi.middleware,
    ],
});

export { store };
