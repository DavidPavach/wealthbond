import { getAxiosInstance } from "./config.service";

// Axios Instances
const axiosInstance = getAxiosInstance();

// Presigned URL
export const fetchPresignedUrl = async (data: PresignedPayload[]) => {
    const response = await axiosInstance.post("general/presigned", {
        items: data,
    });
    return response.data;
};

// Create a User
export const createUserFn = async (data: UserCreation) => {
    const response = await axiosInstance.post("users/create", data);
    return response.data;
}

// Resend Email Verification
export const resendVerificationFn = async () => {
    const response = await axiosInstance.get("users/resend");
    return response;
}

// Verify User
export const verifyUserFn = async (data: { verificationCode: string }) => {
    const response = await axiosInstance.post("users/verify", data);
    return response.data;
}

// Password Reset Verification
export const passResetVerifyFn = async (data: { email: string }) => {
    const response = await axiosInstance.post("auth/passwordResetVerification", data);
    return response.data;
}

// Verify Password Reset OTP
export const verifyPassResetOtpFn = async (data: { email: string, otp: string }) => {
    const response = await axiosInstance.post("auth/verifyPasswordResetOTP", data);
    return response.data;
}

// Reset Password
export const resetPasswordFn = async (data: { email: string, password: string }) => {
    const response = await axiosInstance.post("auth/resetPassword", data);
    return response.data;
}

// Submit Kyc
export const userKycFn = async (data: KycPayload) => {
    const response = await axiosInstance.patch("users/kyc", data);
    return response.data;
};

// Login User
export const loginUserFn = async (data: UserAuth) => {
    const response = await axiosInstance.post("auth/login", data);
    return response.data;
};

// Delete Notification
export const deleteNotificationFn = async (id: string) => {
    const response = await axiosInstance.delete(`notifications/delete/${id}`);
    return response.data;
}

// Fetch Dashboard Values
export const fetchDashboardValuesFn = async () => {
    const response = await axiosInstance.get("transactions/dashboardValues");
    return response.data;
}

// Fetch Prices
export const fetchPricesFn = async () => {
    const response = await axiosInstance.get("transactions/fetchPrices");
    return response.data;
}

// Get logged in user details
export const getUserDetailsFn = async () => {
    const response = await axiosInstance.get("users/currentUser")
    return response.data;
}

// Get logged in user balance
export const getUserBalanceFn = async () => {
    const response = await axiosInstance.get(`users/getBalance`)
    return response.data;
}

// Fetch coin details
export const getCoinDetailsFn = async (coin: string) => {
    const response = await axiosInstance.get(`transactions/getCoinDetails/${coin}`);
    return response.data;
}

// Fetch coin transactions
export const getCoinTransactionsFn = async (coin: string, page: number, limit: number) => {
    const response = await axiosInstance.get(`transactions/getCoinTransactions/${coin}?page=${page}&limit=${limit}`)
    return response.data;
}

// Plans
export const getAllPlansFn = async () => {
    const response = await axiosInstance.get(`plans/get`)
    return response.data;
}

// Fetch Type Transactions
export const getUserTypeTransactionFn = async (type: string, page?: number, limit?: number) => {
    const response = await axiosInstance.get(`transactions/typeTransactions/${type}?page=${page}&limit=${limit}`);
    return response.data;
}

// Create new Transaction
export const newTransactionFn = async (data: NewTransaction) => {
    const response = await axiosInstance.post(`transactions/create`, data);
    return response.data;
}

// Fetch all transactions
export const getAllTxsFn = async (page?: number, limit?: number) => {
    const response = await axiosInstance.get(`transactions/userTransactions?page=${page}&limit=${limit}`);
    return response.data;
}

// Create new Investment
export const NewInvestmentFn = async (data: NewInvestment) => {
    const response = await axiosInstance.post(`investments/create`, data);
    return response.data;
}

// Fetch all Investments
export const getAllIntsFn = async (page?: number, limit?: number) => {
    const response = await axiosInstance.get(`investments/get?page=${page}&limit=${limit}`);
    return response.data;
}

// Update Profile Picture
export const updateProfilePicture = async (data: ProfilePicUpload) => {
    const response = await axiosInstance.patch(`users/updateProfilePicture`, data)
    return response.data;
}

// Update Other Details
export const updateDetails = async (data: EditUserPayload) => {
    const response = await axiosInstance.patch(`users/update`, data);
    return response.data;
}

// Fetch a user's referrals
export const getUserReferralFn = async () => {
    const response = await axiosInstance.get(`referrals/get`);
    return response.data;
}

// Log Out
export const logout = async () => {
    const response = await axiosInstance.post(`auth/logout`);
    return response.data;
};



// Administration


// Admin Authentication
export const authAdminFn = async (data: AuthAdmin) => {
    const response = await axiosInstance.post(`auth/adminLogin`, { ...data, device: {} });
    return response.data;
}

// Fetch all Transactions
export const adminTxsFn = async (type: string, page?: number, limit?: number) => {
    const response = await axiosInstance.get(`transactions/getAllTransactions/${type}?page=${page}&limit=${limit}`);
    return response.data;
}

// Update Transaction
export const adminUpdateTxFn = async (data: { status: string, transactionId: string }) => {
    const response = await axiosInstance.patch(`transactions/updateTransaction`, data);
    return response.data;
}

// Delete Transaction
export const deleteTxFn = async (transactionId: string) => {
    const response = await axiosInstance.delete(`transactions/delete/${transactionId}`);
    return response.data;
}

// Fetch all users
export const getUsersFn = async (page?: number, limit?: number) => {
    const response = await axiosInstance.get(`users/allUsers?page=${page}&limit=${limit}`);
    return response.data;
}

// Get a User
export const adminGetUserFn = async (value: string) => {
    const response = await axiosInstance.get(`users/getUser/${value}`);
    return response.data;
}

// Update Users
export const adminUpdateUserFn = async (data: AdminUpdateUser) => {
    const response = await axiosInstance.patch(`users/adminUpdate`, data);
    return response.data;
}

// Get User Balance
export const adminUserBalanceFn = async (userId: string) => {
    const response = await axiosInstance.post(`transactions/getUserBalance/${userId}`);
    return response.data;
}

// Create User Transaction
export const adminCreateTxFn = async (data: TxPayload) => {
    const response = await axiosInstance.post(`transactions/createUserTransaction`, data);
    return response.data;
}

// Get Plans for admin
export const adminGetPlansFn = async () => {
    const response = await axiosInstance.get(`plans/get`)
    return response.data;
}

// Update Plan
export const adminUpdatePlanFn = async (data: EditPlanPayload) => {
    const response = await axiosInstance.patch(`plans/update`, {...data, roi: parseFloat(data.roi)});
    return response.data;
}

// Create Plan
export const adminCreatePlanFn = async (data: Omit<EditPlanPayload, "planId">) => {
    const response = await axiosInstance.post(`plans/create`, {...data, roi: parseFloat(data.roi)});
    return response.data;
}

// Delete Plan
export const adminDeletePlanFn = async (planId: string) => {
    const response = await axiosInstance.delete(`plans/delete/${planId}`);
    return response.data;
}

// Get all Investments
export const adminGetIntsFn = async (page?: number, limit?: number) => {
    const response = await axiosInstance.get(`investments/getAll?page=${page}&limit=${limit}`);
    return response.data;
}

// Update an Investment
export const adminEditIntsFn = async (data: { investmentId: string, status: string }) => {
    const response = await axiosInstance.patch(`investments/update`, data);
    return response.data;
}

// Fetch all Referrals
export const adminReferralFn = async (page?: number, limit?: number) => {
    const response = await axiosInstance.get(`referrals/getAll?page=${page}&limit=${limit}`);
    return response.data;
}

// Delete Referral
export const deleteReferralFn = async (referralId: string) => {
    const response = await axiosInstance.delete(`referrals/delete/${referralId}`);
    return response.data;
}

// Get All Admins
export const adminGetAdminFn = async () => {
    const response = await axiosInstance.get(`admins/getAdmins`);
    return response.data;
}

// Get Current Logged In Admin
export const adminDetailsFn = async () => {
    const response = await axiosInstance.get(`admins/getDetails`);
    return response.data;
}

// Update Admin
export const adminUpdateFn = async (data: AdminUpdate) => {
    const response = await axiosInstance.patch(`admins/updateAdmin`, data);
    return response.data;
}

// Create Notification
export const createNotificationFn = async (data: NotificationPayload) => {
    const response = await axiosInstance.post(`notification/create`, data);
    return response.data;
}
