import BaseApi from "./BaseApi";

const UserEndpoint = BaseApi.injectEndpoints({
    endpoints: (builder) => ({
        NewUser: builder.mutation({
            query: (arg) => ({ url: '/user/create-user', body: arg, method: 'POST' })
        }),
        ConnectWallet: builder.mutation({
            query: (arg) => ({ url: '/user/connect-wallet', body: arg, method: 'POST' })
        }),
        PointTable: builder.query({
            query: (arg) => ({ url: '/point/point-table', body: arg, method: 'GET' }),
            providesTags: ["User", "task"]
        }),
        FindReferer: builder.query({
            query: () => ({ url: '/user/ReferList', method: 'GET' }),
            providesTags: ["User"]
        }),
        AllUserList: builder.query({
            query: () => ({ url: '/user/all-user-admin', method: 'GET' }),
            providesTags: ["admin_user"]
        }),
        UpdateSpacificUser: builder.mutation({
            query: (arg) => ({
                url: "/user/update-user-from-admin",
                method: "PUT",
                body: arg
            }),
            invalidatesTags: ["admin_user"]
        })
    })
});

export const { useConnectWalletMutation, useUpdateSpacificUserMutation, useNewUserMutation, useAllUserListQuery, usePointTableQuery, useFindRefererQuery } = UserEndpoint;