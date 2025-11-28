import { createApi } from "@reduxjs/toolkit/query/react";
import baseQuery from "./baseQuery";

export const productApi = createApi({
    reducerPath: "productApi",
    baseQuery,
    tagTypes: ["Product"],
    endpoints: (builder) => ({
        getProducts: builder.query({
            query: ({ page = 1, limit = 8 }) => ({
                url: `/products`,
                params: { _page: page, _limit: limit },
            }),
            transformResponse: (response) => {
                return {
                    data: response.data.items || [],
                    total: response.data.pagination?.total || 0,
                };
            },
            providesTags: (result) =>
                result
                    ? [
                          ...result.data.map((p) => ({
                              type: "Product",
                              id: p.id,
                          })),
                          { type: "Product", id: "LIST" },
                      ]
                    : [{ type: "Product", id: "LIST" }],
        }),

        addProduct: builder.mutation({
            query: (body) => ({
                url: "/products",
                method: "POST",
                body,
            }),
            invalidatesTags: [{ type: "Product", id: "LIST" }],
        }),

        updateProduct: builder.mutation({
            query: ({ id, ...patch }) => ({
                url: `/products/${id}`,
                method: "PUT",
                body: patch,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: "Product", id },
                { type: "Product", id: "LIST" },
            ],
        }),

        deleteProduct: builder.mutation({
            query: (id) => ({
                url: `/products/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: (result, error, id) => [
                { type: "Product", id },
                { type: "Product", id: "LIST" },
            ],
        }),
    }),
});

export const {
    useGetProductsQuery,
    useAddProductMutation,
    useUpdateProductMutation,
    useDeleteProductMutation,
} = productApi;
