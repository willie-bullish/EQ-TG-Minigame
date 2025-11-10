import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BaseApi = createApi({
    reducerPath: 'api',
    tagTypes: ["Farming", "User", "admin_user", "admin_task", "task", "donate"],
    baseQuery: fetchBaseQuery({
        baseUrl: import.meta.env.DEV === true? import.meta.env.VITE_DEV_SERVER: import.meta.env.VITE_LIVE_SERVER,
        prepareHeaders(headers) {
            const token = sessionStorage.getItem('token');
            headers.set('Authorization', token as string)
        },
    }),
    endpoints: () => ({}),

});

export default BaseApi;