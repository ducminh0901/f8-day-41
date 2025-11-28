// import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import httpRequest from "@/utils/httpRequest";

const baseQuery = async (args) => {
    const isObject = typeof args === "object";

    const config = {
        url: isObject ? args.url : args,
        method: isObject ? args.method : "GET",
        headers: {},
    };

    // Body
    if (isObject && args.body) config.data = args.body;

    // Custom headers
    if (isObject && args.headers) {
        config.headers = { ...config.headers, ...args.headers };
    }

    // Auto attach token
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    try {
        const response = await httpRequest(config);
        return { data: response };
    } catch (error) {
        return {
            error: {
                status: error.response?.status,
                data: error.response?.data || error.message,
            },
        };
    }
};

export default baseQuery;
