import BaseApi from "./BaseApi";

const DonateEndpoint = BaseApi.injectEndpoints({
    endpoints: (builder) => ({
        newDonate: builder.mutation({
            query: (arg) => ({
                url: '/donate/new-donate',
                method: 'POST',
                body: arg
            }),
            invalidatesTags: ["donate"]
        }),
        getDonate: builder.query({
            query: () => ({
                url: '/donate/get-donate',
                method: 'GET',
            }),
            providesTags: ["donate"]
        }),
    })
});

export const { useNewDonateMutation, useGetDonateQuery } = DonateEndpoint;