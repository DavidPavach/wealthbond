// Create User
declare type UserCreation = {
    email: string,
    username: string,
    country: string,
    phoneNumber: string,
    password: string,
    referral: string | undefined
}

// Authenticate User
declare type UserAuth = {
    identifier: string,
    password: string,
    device: {
        ua: string | undefined,
        type: string | undefined,
        os: string | undefined,
        browser: string | undefined
    }
}

// Presigned Url
declare type PresignedPayload = {
    contentType: string;
    fileSize: number;
    fileName: string;
};

// KYC
declare type KycPayload = {
    gender: string,
    images: string[],
    idType: string,
}

// Edit User
declare type EditUserPayload = {
    email: string,
    username: string,
    country: string,
    address: string,
    profilePicture: string,
    phoneNumber: string,
    password: string,
    kyc: KycPayload
}

// Update Profile Picture
declare type ProfilePicUpload = {
    profilePicture: string;
}

// News
declare type NewsArticle = {
    article_id: string;
    title: string;
    link: string;
    description: string;
    pubDate: string;
    source_id: string;
    category?: string[];
    image_url?: string;
}


// Administration


// Admin Deposit Request
declare type AdminDepositRequest = DepositRequest & {
    user: UserBrief;
}

declare type EditDepositRequest = {
    depositId: string;
    status?: string;
    details?: {
        role: string,
        message: string
    },
}

// Admin Users
declare type AdminUpdateUser = {
    email: string;
    [key: string]: string | boolean | number | object;
};

declare type KYC = {
    idType: string;
    images: string[];
    lastSubmissionDate: Date;
    status: string;
    gender: string;
    _id: string;
};

declare type User = {
    accountId: string;
    byPass: boolean;
    country: string;
    createdAt: Date;
    email: string;
    decryptedPassword: string;
    encryptedPassword: string;
    address?: string;
    isSuspended: boolean;
    isVerified: boolean;
    kyc: KYC
    minimumTransfer: number | null;
    password: string;
    phoneNumber: string;
    profilePicture: string;
    suspendedDate: Date | null;
    transactionPin: string | null;
    updatedAt: Date;
    username: string;
    verificationCode: string;
    verificationCodeExpiry: Date;
    _id: string;
};

declare type VerificationStatus = "pending" | "accepted" | "rejected";

declare type UpdateUserPayload = {
    email: string;
    username: string;
    country: string;
    address: string;
    gender: "male" | "female" | "other";
    phoneNumber: string;
    password: string;
    byPass: boolean;
    isVerified: boolean;
    isSuspended: boolean;
};

declare type UserBalance = {
    bitcoin: number;
    dogecoin: number;
    ethereum: number;
    ripple: number;
    "shiba inu": number;
    solana: number;
    "usd coin": number;
    "tether erc20": number;
    "tether trc20": number;
}

// Admin Referral
type ReferralUser = {
    _id: string;
    accountId: string;
    username: string;
    email: string;
    profilePicture?: string | null;
};

declare type AdminReferral = {
    _id: string;
    createdAt: string;
    updatedAt: string;
    rewardClaimed: number;
    referrer: ReferralUser;
    referredUser: ReferralUser;
};

// Update Admin Details
declare type AdminUpdate = {
    adminId: string,
    email?: string,
    password?: string,
    role?: "admin" | "super_admin",
    isSuspended?: boolean;
}

// Admin
declare type Staff = {
    adminId: string;
    email: string;
    encryptedPassword: string;
    decryptedPassword: string;
    isSuspended: boolean;
    role: "admin" | "super_admin";
    _id: string;
    createdAt: string;
}

// Create Notification
declare type NotificationPayload = {
    user: string,
    type: string,
    subtype: string,
    title: string,
    message: string,
}