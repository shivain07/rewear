export const apiBaseUrl =
    process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export const appRoutes = {
    landing: "/",
    home: "/home",
    search: "/search",
    login: "/login",
    register: "/register",
    registerCheckEmail: "/register/check-email",
    verifyEmail: "/verify-email",
    favourites: "/favourites",
    messages: "/messages",
    profile: "/profile",
    sell: "/sell",
    sellListings: "/sell/listings",
    sellRequests: "/sell/requests",
    sellProfile: "/sell/profile",
    sellNew: "/sell/new",
    category: (slug: string) => `/category/${encodeURIComponent(slug)}`,
    product: (id: string) => `/product/${encodeURIComponent(id)}`,
    conversation: (id: string) => `/messages/${encodeURIComponent(id)}`,
    requests: "/requests",
    privacy: "/privacy",
    terms: "/terms",
} as const;

export const authApi = {
    register: "/api/auth/register",
    verifyEmail: "/api/auth/verify-email",
    resendVerification: "/api/auth/resend-verification",
    login: "/api/auth/login",
    google: "/api/auth/google",
    refresh: "/api/auth/refresh",
    logout: "/api/auth/logout",
    me: "/api/auth/me",
    becomeSeller: "/api/auth/become-seller",
    becomeBuyer: "/api/auth/become-buyer",
} as const;

export const productApi = {
    list: "/api/products",
    byId: (id: string) => `/api/products/${encodeURIComponent(id)}`,
    uploadAuth: (id: string) =>
        `/api/products/${encodeURIComponent(id)}/images/upload-auth`,
    images: (id: string) => `/api/products/${encodeURIComponent(id)}/images`,
    image: (productId: string, imageId: string) =>
        `/api/products/${encodeURIComponent(productId)}/images/${encodeURIComponent(imageId)}`,
} as const;

export const sellerApi = {
    profile: "/api/sellers/profile",
    me: "/api/sellers/me",
    dashboard: "/api/sellers/me/dashboard",
    myProducts: "/api/sellers/me/products",
    productStock: (id: string) =>
        `/api/sellers/me/products/${encodeURIComponent(id)}/stock`,
    byId: (id: string) => `/api/sellers/${encodeURIComponent(id)}`,
} as const;

export const requestApi = {
    create: "/api/requests",
    received: "/api/requests/received",
    sent: "/api/requests/sent",
    accept: (id: string) =>
        `/api/requests/${encodeURIComponent(id)}/accept`,
    decline: (id: string) =>
        `/api/requests/${encodeURIComponent(id)}/decline`,
    cancel: (id: string) =>
        `/api/requests/${encodeURIComponent(id)}/cancel`,
} as const;

export const favouriteApi = {
    list: "/api/favourites",
    ids: "/api/favourites/ids",
    byProductId: (id: string) =>
        `/api/favourites/${encodeURIComponent(id)}`,
} as const;

export const conversationApi = {
    list: "/api/conversations",
    messages: (id: string) =>
        `/api/conversations/${encodeURIComponent(id)}/messages`,
    read: (id: string) =>
        `/api/conversations/${encodeURIComponent(id)}/read`,
} as const;
