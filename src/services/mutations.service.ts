import { useMutation, useQueryClient } from "@tanstack/react-query";

// API Endpoints
import * as API from "./api.service";

// Create New Users
export function useRegisterUser() {
    return useMutation({
        mutationFn: (data: UserCreation) => API.createUserFn(data),
        onError: (error) => {
            console.error("Registration failed:", error);
        }
    })
}

// Resend Verification Email
export function useResendVerification() {
    return useMutation({
        mutationFn: () => API.resendVerificationFn(),
        onError: (error) => {
            console.error("Resend Verification Code failed:", error);
        }
    })
}

// Verify User
export function useVerifyUser() {
    return useMutation({
        mutationFn: (data: { verificationCode: string }) => API.verifyUserFn(data),
        onError: (error) => {
            console.error("User Verification failed:", error);
        }
    })
}

// Password Reset Verification
export function usePasswordResetVerification() {

    return useMutation({
        mutationFn: (data: { email: string }) => API.passResetVerifyFn(data),
        onError: (error) => {
            console.error("Password reset otp email failed:", error);
        }
    })
}

// Verify Password OTP
export function useVerifyPasswordResetOTP() {

    return useMutation({
        mutationFn: (data: { email: string, otp: string }) => API.verifyPassResetOtpFn(data),
        onError: (error) => {
            console.error("User password reset verification failed:", error);
        }
    })
}

// Reset Password
export function usePasswordReset() {

    return useMutation({
        mutationFn: (data: { email: string; password: string; }) => API.resetPasswordFn(data),
        onError: (error) => {
            console.error("User password reset failed:", error);
        }
    })
}

// Kyc
export function useUserKyc() {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: KycPayload) => API.userKycFn(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['userDetails'] });
        },
        onError: (error) => {
            console.error("User Kyc failed:", error);
        }
    })
}

// Authenticate Users
export function useAuthUser() {
    return useMutation({
        mutationFn: (data: UserAuth) => API.loginUserFn(data),
        onError: (error) => {
            console.error("Login failed:", error);
        },
    })
}


// Create new Transaction
export function useNewTransaction() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: NewTransaction) => API.newTransactionFn(data),
        onSuccess: (_result, variables) => {
            const typeKey = `${variables.transactionType ?? variables.transactionType}_transactions`;
            queryClient.invalidateQueries({ queryKey: [typeKey] });
            queryClient.invalidateQueries({ queryKey: ['transactions'] });
        },
        onError: (error) => {
            console.error('User new transaction failed:', error);
        },
    });
}

// Create new Investment
export function useNewInvestment() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: NewInvestment) => API.NewInvestmentFn(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['investments'] });
        },
        onError: (error) => {
            console.error('User new investment failed:', error);
        },
    });
}

// Update Profile Picture
export function useUpdateProfilePicture() {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: ProfilePicUpload) => API.updateProfilePicture(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['userDetails'] });
        },
        onError: (error) => {
            console.error("User Profile Picture Update failed:", error);
        }
    })
}

// Update User Profile
export function useUpdateUserProfile() {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: EditUserPayload) => API.updateDetails(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['userDetails'] });
        },
        onError: (error) => {
            console.error("User Profile Update failed:", error);
        }
    })
}




// Administration


// Admin Authentication
export function useAdminAuth() {

    return useMutation({
        mutationFn: (data: { email: string, password: string }) => API.authAdminFn(data),
        onError: (error) => {
            console.error("Admin authentication:", error);
        }
    })
}

// Update Transaction
export function useAdminUpdateTx() {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: { status: string, transactionId: string }) => API.adminUpdateTxFn(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['adminTransactions'] });
        },
        onError: (error) => {
            console.error("Transaction Editing failed:", error);
        },
    })
}

// Delete Transaction
export function useAdminDeleteTx() {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (transactionId: string) => API.deleteTxFn(transactionId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['adminTransactions'] });
        },
        onError: (error) => {
            console.error("Transaction Deletion failed:", error);
        },
    })
}


// Update User Details
export function useAdminUpdateUser() {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: AdminUpdateUser) => API.adminUpdateUserFn(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['adminUsers'] });
        },
        onError: (error) => {
            console.error("User Update failed:", error);
        }
    })
}

// Create User Transaction
export function useAdminCreateTx() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: TxPayload) => API.adminCreateTxFn(data),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({ queryKey: ["adminTransactions"] });

            // `variables` is the TxPayload you passed into mutate()
            queryClient.invalidateQueries({
                queryKey: [`${variables.user}-balance`],
            });
        },
        onError: (error) => {
            console.error("Create User Transaction failed:", error);
        },
    });
}

// Edit Plan
export function useAdminEditPlan() {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: EditPlanPayload) => API.adminUpdatePlanFn(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['adminPlans'] });
        },
        onError: (error) => {
            console.error("Plan Update failed:", error);
        }
    })
}

// Create Plan
export function useAdminCreatePlan() {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: Omit<EditPlanPayload, 'planId'>) => API.adminCreatePlanFn(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['adminPlans'] });
        },
        onError: (error) => {
            console.error("Plan Creation failed:", error);
        }
    })
}

// Delete Plan
export function useAdminDeletePlan() {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (planId: string) => API.adminDeletePlanFn(planId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['adminPlans'] });
        },
        onError: (error) => {
            console.error("Plan Deletion failed:", error);
        }
    })
}

// Edit Investment
export function useAdminEditInts() {
    
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: { investmentId: string, status: string }) => API.adminEditIntsFn(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['adminInvestments'] });
        },
        onError: (error) => {
            console.error("Investment Editing failed:", error);
        },
    })
}

// Delete Referral
export function useAdminReferral() {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (referralId: string) => API.deleteReferralFn(referralId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['adminReferrals'] });
        },
        onError: (error) => {
            console.error("Referral Deletion failed:", error);
        },
    })
}

// Update Other Admin
export function useAdminUpdate() {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: AdminUpdate) => API.adminUpdateFn(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admins'] });
            queryClient.invalidateQueries({ queryKey: ['currentAdmin'] });
        },
        onError: (error) => {
            console.error("Delete Wallet failed:", error);
        }
    })
}

// Create Notification
export function useAdminNotification(){

    return useMutation({
        mutationFn: (data: NotificationPayload) => API.createNotificationFn(data),
        onError: (error) => {
            console.error("Create Notification:", error);
        }
    })
}