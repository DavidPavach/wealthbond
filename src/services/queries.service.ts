import { useQuery } from "@tanstack/react-query";

// APIs
import * as API from "./api.service";

// Get Dashboard Values
export function useDashboardValues() {
    return useQuery({
        queryKey: ['dashboardValues'],
        queryFn: () => API.fetchDashboardValuesFn()
    })
}

//Get Prices
export function usePrices() {
    return useQuery({
        queryKey: ['prices'],
        queryFn: () => API.fetchPricesFn()
    })
}

//Get Current logged In User Details
export function useUserDetails() {
    return useQuery({
        queryKey: ["userDetails"],
        queryFn: () => API.getUserDetailsFn()
    })
}

//Get Current Logged In User Balance
export function useUserBalance() {
    return useQuery({
        queryKey: ['userBalance'],
        queryFn: () => API.getUserBalanceFn()
    })
}

// Get Coin Details
export function useGetCoinDetails(coin: string) {
    return useQuery({
        queryKey: [`${coin}_details`],
        queryFn: () => API.getCoinDetailsFn(coin)
    })
}

// Get Coin Transactions
export function useUserCoinTransactions(coin: string, page: number = 1, limit: number = 50) {
    return useQuery({
        queryKey: [`${coin}_transactions`, page, limit],
        queryFn: () => API.getCoinTransactionsFn(coin, page, limit)
    })
}

// Get Plans
export function usePlans() {
    return useQuery({
        queryKey: ["allPlans"],
        queryFn: () => API.getAllPlansFn()
    })
}

// Get any Transaction type you want
export function useUserTypeTransactions(type: string, page: number = 1, limit: number = 50) {
    return useQuery({
        queryKey: [`${type}_transactions`, page, limit],
        queryFn: () => API.getUserTypeTransactionFn(type, page, limit)
    })
}

// Get all user Transactions
export function useUserAllTxs(page: number = 1, limit: number = 50) {
    return useQuery({
        queryKey: ['transactions', page, limit],
        queryFn: () => API.getAllTxsFn(page, limit),
        staleTime: 0,
    });
}


// Get all user Investments
export function useUserAllInts(page: number = 1, limit: number = 50) {
    return useQuery({
        queryKey: ['investments'],
        queryFn: () => API.getAllIntsFn(page, limit)
    })
}

// Get all user referrals
export function useUserAllRefs() {
    return useQuery({
        queryKey: ['referrals'],
        queryFn: () => API.getUserReferralFn()
    })
}


// Administrations

// Get all transactions
export function useAdminTxs(type: string, page: number = 1, limit: number = 50) {
    return useQuery({
        queryKey: ["adminTransactions", type, page, limit],
        queryFn: () => API.adminTxsFn(type, page, limit)
    })
}

// Get all Users
export function useAdminUsers(page: number = 1, limit: number = 50) {
    return useQuery({
        queryKey: ["adminUsers", page, limit],
        queryFn: () => API.getUsersFn(page, limit)
    })
}

// Get a User  with full option
export function useAdminGetUser(value: string) {
    return useQuery({
        queryKey: ["adminUser", value],
        queryFn: () => API.adminGetUserFn(value),
        enabled: value.length >= 6
    })
}

// Get User Balance
export function useAdminUserBalance(userId: string) {
    return useQuery({
        queryKey: [`${userId}-balance`],
        queryFn: () => API.adminUserBalanceFn(userId)
    })
}

// Get Plans
export function useAdminPlans() {
    return useQuery({
        queryKey: [`adminPlans`],
        queryFn: () => API.adminGetPlansFn()
    })
}

// Get Investments
export function useAdminInts(page: number = 1, limit: number = 50) {
    return useQuery({
        queryKey: [`adminInvestments`, page, limit],
        queryFn: () => API.adminGetIntsFn(page, limit)
    })
}

//Get Referrals
export function useAdminRefs(page: number = 1, limit: number = 50) {
    return useQuery({
        queryKey: [`adminReferrals`, page, limit],
        queryFn: () => API.adminReferralFn(page, limit)
    })
}


// Get all Admins
export function useGetAdmins() {
    return useQuery({
        queryKey: ["admins"],
        queryFn: () => API.adminGetAdminFn(),
    })
}

// Get Current Logged In Admin
export function useGetCurrentAdmin() {
    return useQuery({
        queryKey: ["currentAdmin"],
        queryFn: () => API.adminDetailsFn(),
    })
}